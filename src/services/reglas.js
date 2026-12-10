const requerido = (v) => v.trim() !== '' || 'Este campo es obligatorio.';
const patron = (value, message) => ({ value, message });
const largo = (n) => ({ value: n, message: `Máximo ${n} caracteres.` });

export const reglas = {
  nombre: {
    validate: { requerido, minimo: (v) => v.trim().length >= 2 || 'Mínimo 2 caracteres.' },
    maxLength: largo(100),
    pattern: patron(/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]+$/, 'Usa solo letras y espacios.')
  },
  email: {
    validate: { requerido },
    maxLength: largo(150),
    pattern: patron(/^\s*[^\s@]+@[^\s@]+\.[^\s@]{2,}\s*$/, 'Ingresa un correo como nombre@dominio.cl')
  },
  password: {
    required: 'Ingresa una contraseña.',
    minLength: { value: 6, message: 'Mínimo 6 caracteres.' },
    maxLength: largo(72)
  },
  telefono: { pattern: patron(/^$|^\+?[0-9 ]{8,15}$/, 'Ingresa de 8 a 15 dígitos, ej. +56 9 1234 5678') }
};
