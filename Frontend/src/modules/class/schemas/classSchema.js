import * as yup from 'yup';

export const classSchema = yup.object().shape({
  name: yup
    .string()
    .required('Nombre de la clase obligatorio')
    .min(3, 'El nombre debe tener entre 3 y 35 caracteres')
    .max(35, 'El nombre debe tener entre 3 y 35 caracteres'),

  description: yup
    .string()
    .required('Descripción de la clase obligatoria')
    .min(3, 'La descripción debe tener entre 3 y 45 caracteres')
    .max(45, 'La descripción debe tener entre 3 y 45 caracteres'),

  allow_student_announcements: yup
    .boolean()
    .optional()
    .typeError('Dato no valido'),

  students: yup
    .array()
    .of(yup.string())
    .optional()
    .typeError('students debe ser un arreglo'),

  created_at: yup
    .date()
    .optional()
    .typeError('created_at debe ser una fecha válida'),

  updated_at: yup
    .date()
    .optional()
    .typeError('updated_at debe ser una fecha válida')
});
