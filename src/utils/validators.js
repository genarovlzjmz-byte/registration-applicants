import * as yup from 'yup';

// Regex CURP mexicana
const CURP_REGEX = /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/;

export const ubicacionSchema = yup.object({
  estadoId: yup.number().required('Selecciona un estado').positive(),
  municipioId: yup.number().required('Selecciona un municipio').positive(),
  localidadId: yup.number().nullable(),
});

export const modalidadSchema = yup.object({
  modalidadId: yup.number().required('Selecciona una modalidad').positive(),
});

export const registroSchema = yup.object({
  curp: yup
    .string()
    .required('La CURP es obligatoria')
    .length(18, 'La CURP debe tener 18 caracteres')
    .matches(CURP_REGEX, 'Formato de CURP inválido')
    .uppercase(),
  nombre: yup.string().required('El nombre es obligatorio').max(100),
  apellidoPaterno: yup.string().required('El primer apellido es obligatorio').max(100),
  apellidoMaterno: yup.string().max(100).nullable(),
  email: yup
    .string()
    .required('El correo electrónico es obligatorio')
    .email('Formato de correo inválido'),
  emailConfirmacion: yup
    .string()
    .required('Confirma tu correo electrónico')
    .oneOf([yup.ref('email')], 'Los correos no coinciden'),
  password: yup
    .string()
    .required('La contraseña es obligatoria')
    .min(8, 'Mínimo 8 caracteres'),
  passwordConfirmacion: yup
    .string()
    .required('Confirma tu contraseña')
    .oneOf([yup.ref('password')], 'Las contraseñas no coinciden'),
});

export const loginSchema = yup.object({
  email: yup.string().required('El correo es obligatorio').email('Formato inválido'),
  curp: yup
    .string()
    .required('La CURP es obligatoria')
    .length(18, 'La CURP debe tener 18 caracteres'),
  password: yup.string().required('La contraseña es obligatoria'),
});
