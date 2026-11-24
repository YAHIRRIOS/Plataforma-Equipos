import bcrypt from 'bcrypt'

export class AuthService {
    constructor(userRepository) {
        this.userRepository = userRepository
        
    }
        loginUser = async (email, password) => {
            const user = await this.userRepository.findByEmail(email)
            if (!user || !await bcrypt.compare(password, user.password)) {
                throw new Error('Email o contraseña incorrectos')
            }
    
            const { password: _, ...userWithoutPassword } = user.toObject()
    
            return userWithoutPassword
        }
        
}