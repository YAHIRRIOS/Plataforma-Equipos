import { body } from 'express-validator';
import { handleValidationErrors } from './handleValidationErrors.js';

const emailRule = () =>
  body('email')
    .isString().withMessage('El email debe ser una cadena de texto')
    .bail()
    .trim()
    .notEmpty().withMessage('El email es obligatorio')
    .isLength({ max: 100 }).withMessage('El email es demasiado largo')
    .isEmail().withMessage('Debe ser un email válido')
    .normalizeEmail({ gmail_remove_dots: false });

const passwordRule = (field = 'password') =>
  body(field)
    .isString().withMessage('La contraseña debe ser una cadena de texto')
    .bail()
    .notEmpty().withMessage('La contraseña es obligatoria')
    .isLength({ min: 8, max: 128 }).withMessage('La contraseña debe tener entre 8 y 128 caracteres')
    .matches(/[a-zA-Z]/).withMessage('La contraseña debe contener al menos una letra')
    .matches(/\d/).withMessage('La contraseña debe contener al menos un número');

const nameRule = () =>
  body('name')
    .isString().withMessage('El nombre debe ser una cadena de texto')
    .bail()
    .trim()
    .escape()
    .notEmpty().withMessage('El nombre es obligatorio')
    .isLength({ min: 2, max: 30 }).withMessage('El nombre debe tener entre 2 y 30 caracteres')
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+$/).withMessage('El nombre debe contener solo letras, sin espacios');

export const validateLogin = [
  emailRule(),
  passwordRule('password'),
  handleValidationErrors
];

export const validateCreateUser = [
  nameRule(),
  emailRule(),
  passwordRule('password'),
  handleValidationErrors
];

export const validateRecoveryEmail = [
  emailRule(),
  handleValidationErrors
];

export const validatePasswordReset = [
  body('code')
    .isString().withMessage('El código debe ser una cadena de texto')
    .bail()
    .trim()
    .matches(/^\d{6}$/).withMessage('El código debe tener exactamente 6 dígitos'),
  passwordRule('newPassword'),
  handleValidationErrors
];

export const validateUpdateUser = [
  nameRule(),
  emailRule(),
  passwordRule('password'),
  handleValidationErrors
];
