import bcrypt from 'bcrypt'
import config from '../config.js'
import { generarCodigo } from '../utils/randomCode.js'
import transporter from '../mailConfig/mail.js'



export class UserService {
    constructor(userRepository, passwordResetRateLimitRepository) {
        this.userRepository = userRepository
        this.passwordResetRateLimitRepository = passwordResetRateLimitRepository
    }


    createUser = async (userData) => {
        const { name, email, password } = userData

        const emailExists = await this.userRepository.findByEmail(email)
        if (emailExists) { throw new Error('El Email ya esta registrado') }
        const saltRounds = Number(config.secret.salt);
        const hashPassword = await bcrypt.hash(password, saltRounds)
        const newUser = {
            name,
            email,
            password: hashPassword
        }

        return await this.userRepository.create(newUser);
    }



    sendRecoveryPassword = async (email) => {

        const user = await this.userRepository.findByEmail(email);

        if (!user) {
            return;
        }

        const now = new Date();

        const ONE_MINUTE = 60 * 1000;
        const THIRTY_MINUTES = 30 * 60 * 1000;

        // Límite de solicitudes por usuario
        const MAX_ATTEMPTS = 5;

        // COMPROBAR BLOQUEO DEL USUARIO
        if (user.resetBlockedUntil && user.resetBlockedUntil > now) {

            const remainingMs = user.resetBlockedUntil.getTime() - now.getTime();
            const remainingMinutes = Math.ceil(remainingMs / 60000);

            throw new Error(
                `Has alcanzado el límite de solicitudes. Inténtalo nuevamente en ${remainingMinutes} minutos.`
            );
        }

        // REINICIAR BLOQUEO DEL USUARIO SI YA EXPIRÓ
        if (user.resetBlockedUntil && user.resetBlockedUntil <= now) {
            user.resetAttempts = 0;
            user.resetBlockedUntil = null;
        }

        // COMPROBAR INTERVALO MÍNIMO DE UN MINUTO
        if (user.lastResetRequest) {

            const elapsed = now.getTime() - user.lastResetRequest.getTime();

            if (elapsed < ONE_MINUTE) {

                const remainingMs = ONE_MINUTE - elapsed;
                const remainingSeconds = Math.ceil(remainingMs / 1000);

                throw new Error(
                    `Debes esperar ${remainingSeconds} segundos antes de pedir otro código.`
                );
            }
        }

        // OBTENER INTENTOS DEL USUARIO
        const attempts = user.resetAttempts || 0;

        // GENERAR CÓDIGO DE RECUPERACIÓN
        const resetCode = generarCodigo();

        const expiration = new Date(now.getTime() + 10 * 60 * 1000);

        // ACTUALIZAR INFORMACIÓN DEL USUARIO
        user.resetCode = resetCode;
        user.codeExpiration = expiration;
        user.resetAttempts = attempts + 1;
        user.lastResetRequest = now;

        // BLOQUEAR AL USUARIO AL ALCANZAR EL QUINTO INTENTO
        if (user.resetAttempts >= MAX_ATTEMPTS) {
            user.resetBlockedUntil = new Date(now.getTime() + THIRTY_MINUTES);
        }

        // GUARDAR USUARIO
        await user.save();

        // ENVIAR CORREO
        const mailOptions = {
            from: config.transporter.user,
            to: email,
            subject: 'Código de recuperación',
            html: `
            <div style="font-family: Arial, sans-serif; padding: 20px;">
                <h2>Recuperación de Contraseña</h2>
                <p>Tu código de recuperación es:</p>
                <h3 style="color: #007bff;">
                    ${resetCode}
                </h3>
                <p>
                    Este código expirará en 10 minutos.
                </p>
            </div>
        `
        };

        await transporter.sendMail(mailOptions);
    }


    updatePassword = async (code, newPassword) => {

        const user = await this.userRepository.findByResetCode(code)
        if (!user) { throw new Error('Codigo invalido') }

        if (!user.codeExpiration || user.codeExpiration < new Date()) {
            throw new Error('El codigo a expirado')
        }
        const saltRounds = Number(config.secret.salt);
        const hashedPassword = await bcrypt.hash(newPassword, saltRounds)

        user.password = hashedPassword
        user.resetCode = null
        user.codeExpiration = null

        await user.save()
        return { message: 'Contraseña actualizada correctamente' }

    }
    updateUserInformation = async (userId, name, email, password) => {
        if (!userId) { throw new Error("No se recibio Id") }

        const user = await this.userRepository.findById(userId);
        if (!user) { throw new Error('Usuario no encontrado') }

        if (!await bcrypt.compare(password, user.password)) {
            throw new Error('Contraseña incorrecta')
        }

        const existingEmail = await this.userRepository.findByEmail(email)
        if (existingEmail && existingEmail._id.toString() !== userId) {
            throw new Error('El Email ya está en uso por otro usuario')
        }

        user.name = name
        user.email = email

        await user.save()

        return {
            id: user.id,
            name: user.name,
            email: user.email
        }
    }

}
