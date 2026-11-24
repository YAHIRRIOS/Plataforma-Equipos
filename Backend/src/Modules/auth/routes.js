import express from 'express';
import { validateLogin } from '../../validators/validateUser.js';
import { authController } from '../../Components/authComponent.js';
import { createRateLimiter } from '../../Middlewares/security.middleware.js';

export const authRouter = express.Router();

const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Demasiados intentos de inicio de sesión. Inténtalo más tarde.'
});

authRouter.post('/', loginLimiter, validateLogin, authController.login);
// POST /sessions

authRouter.delete('/', authController.logout);
// DELETE /sessions

export default authRouter;
