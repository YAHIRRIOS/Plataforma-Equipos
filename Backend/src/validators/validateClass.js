import { body } from 'express-validator';
import { handleValidationErrors } from './handleValidationErrors.js';

const FORBIDDEN_CLASS_FIELDS = ['_id', 'owner', 'code', 'students', 'created_at', 'updated_at'];

const rejectForbiddenFields = (req, res, next) => {
  const forbiddenPresent = FORBIDDEN_CLASS_FIELDS.filter(
    (field) => Object.prototype.hasOwnProperty.call(req.body || {}, field)
  );

  if (forbiddenPresent.length > 0) {
    return res.status(400).json({
      errors: forbiddenPresent.map((field) => ({
        field,
        message: `El campo '${field}' no está permitido`
      }))
    });
  }

  next();
};

export const validateClass = [
  rejectForbiddenFields,

  body('name')
    .isString().withMessage('El nombre debe ser una cadena de texto')
    .bail()
    .trim()
    .notEmpty().withMessage('Nombre de la clase obligatorio')
    .isLength({ min: 3, max: 35 }).withMessage('El nombre debe tener entre 3 y 35 caracteres')
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s.,_-]+$/).withMessage('El nombre contiene caracteres no permitidos')
    .escape(),

  body('description')
    .isString().withMessage('La descripción debe ser una cadena de texto')
    .bail()
    .trim()
    .notEmpty().withMessage('La descripción de la clase es obligatoria')
    .isLength({ min: 3, max: 45 }).withMessage('La descripción debe tener entre 3 y 45 caracteres')
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s.,_-]+$/).withMessage('La descripción contiene caracteres no permitidos')
    .escape(),

  body('allow_student_announcements')
    .optional()
    .isBoolean()
    .withMessage('allow_student_announcements debe ser true o false'),

  handleValidationErrors
];
