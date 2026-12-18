import express from 'express';
import { userController } from '../../Components/userComponent.js';
import {
  validateCreateUser,
  validateRecoveryEmail,
  validatePasswordReset,
  validateUpdateUser
} from '../../validators/validateUser.js';
import { verifyToken } from '../../auth/validateToken.js';
import { createRateLimiter } from '../../Middlewares/security.middleware.js';

export const router = express.Router();

const passwordResetLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Demasiados intentos de restablecimiento. Inténtalo en 15 minutos.'
});

router.post('/', validateCreateUser, userController.createUser);

// Envio del correo con el codigo para reestablecer la contraseña
router.post('/password-recovery', passwordResetLimiter, validateRecoveryEmail, userController.sendRecoveryCode);

// Actualizacion de la contraseña
router.post('/password-reset', passwordResetLimiter, validatePasswordReset, userController.updatePassword);

// Actualizar informacion
router.post('/update', verifyToken, validateUpdateUser, userController.updateInformation);

router.get('/me', verifyToken, (req, res) => {
  const user = req.user;
  return res.status(200).json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  });
});

export default router;
