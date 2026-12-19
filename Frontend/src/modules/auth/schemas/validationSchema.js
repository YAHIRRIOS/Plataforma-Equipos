import * as yup from 'yup';

export const schemaEmail = yup.object({
  email: yup
    .string()
    .email('Correo no válido')
    .required('El correo es obligatorio')
    .min(5, 'El correo es muy corto')
    .max(100, 'El correo es muy largo')
});

export const schemaAuth = yup.object({
  email: yup
    .string()
    .email('Correo no válido')
    .required('El correo es obligatorio')
    .min(5, 'El correo es muy corto')
    .max(100, 'El correo es muy largo'),

  password: yup
    .string()
    .required('Contraseña obligatoria')
    .min(8, 'Debe tener al menos 8 caracteres')
    .matches(/[A-Z]/, 'Debe contener al menos una letra mayúscula')
    .matches(/[a-z]/, 'Debe contener al menos una letra minúscula')
    .matches(/\d/, 'Debe contener al menos un número')
});

export const schemaRegister = yup.object({
  name: yup
    .string()
    .required('Nombre necesario')
    .min(2, 'Nombre demasiado corto')
    .max(30, 'Nombre demasiado largo')
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+$/, 'El nombre solo puede contener letras'),

  email: yup
    .string()
    .email('Correo no válido')
    .required('El correo es obligatorio')
    .min(5, 'El correo es muy corto')
    .max(100, 'El correo es muy largo'),

  password: yup
    .string()
    .required('Contraseña obligatoria')
    .min(8, 'Debe tener al menos 8 caracteres')
    .matches(/[A-Z]/, 'Debe contener al menos una letra mayúscula')
    .matches(/[a-z]/, 'Debe contener al menos una letra minúscula')
    .matches(/\d/, 'Debe contener al menos un número')
});

export const schemaResetPassword = yup.object({
  code: yup
    .string()
    .required('El código es obligatorio')
    .matches(/^\d{6}$/, 'El código debe tener exactamente 6 dígitos'),

  newPassword: yup
    .string()
    .required('Contraseña obligatoria')
    .min(8, 'Debe tener al menos 8 caracteres')
    .matches(/[A-Z]/, 'Debe contener al menos una letra mayúscula')
    .matches(/[a-z]/, 'Debe contener al menos una letra minúscula')
    .matches(/\d/, 'Debe contener al menos un número')
});
