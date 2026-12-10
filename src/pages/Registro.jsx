import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Toast, ToastContainer } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

import { useForm } from 'react-hook-form';
import { Campo } from '../components/atoms/Campo/Campo';
import { reglas } from '../services/reglas';

const campos = [
  { name: 'nombre', autoComplete: 'given-name', label: 'Nombre', type: 'text', placeholder: 'Tu nombre' },
  { name: 'apellido', autoComplete: 'family-name', label: 'Apellido', type: 'text', placeholder: 'Tu apellido' },
  { name: 'email', autoComplete: 'email', label: 'Correo electrónico', type: 'email', placeholder: 'ejemplo@michi.com' },
  { name: 'telefono', autoComplete: 'tel', label: 'Teléfono (opcional)', type: 'tel', placeholder: '+56 9 1234 5678' },
  { name: 'direccion', autoComplete: 'street-address', label: 'Dirección (opcional)', type: 'text', placeholder: 'Calle 123, Comuna' },
  { name: 'password', autoComplete: 'new-password', label: 'Contraseña (mínimo 6 caracteres)', type: 'password', placeholder: '••••••••' },
  { name: 'confirmPassword', autoComplete: 'new-password', label: 'Confirmar contraseña', type: 'password', placeholder: '••••••••' }
];

export function Registro() {
  const navigate = useNavigate();
  const { registrar } = useAuth();

  const { register, handleSubmit, formState: { errors } } = useForm({ mode: 'onTouched' });
  const [error, setError] = useState('');
  const [mostrar, setMostrar] = useState(false);
  const [registrando, setRegistrando] = useState(false);

  const validaciones = {
    nombre: reglas.nombre,
    apellido: reglas.nombre,
    email: reglas.email,
    telefono: reglas.telefono,
    direccion: { maxLength: { value: 200, message: 'Máximo 200 caracteres.' } },
    password: reglas.password,
    confirmPassword: {
      required: 'Repite la contraseña.',
      validate: (v, datos) => v === datos.password || 'Las contraseñas no coinciden.'
    }
  };

  const enviar = async (formData) => {
    if (registrando) return;
    setError('');
    setRegistrando(true);
    try {
      // POST /api/v1/auth/register: el backend crea siempre un usuario con rol CLIENTE
      await registrar({
        nombre: formData.nombre.trim(),
        apellido: formData.apellido.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        telefono: formData.telefono.trim() || null,
        direccion: formData.direccion.trim() || null
      });
      setMostrar(true);
      setTimeout(() => navigate('/login'), 1800);
    } catch (err) {
      setError(err.message || 'No se pudo completar el registro.');
      setRegistrando(false);
    }
  };

  return (
    <div className="registro-page">
      <ToastContainer position="top-end" className="position-fixed p-3" style={{ zIndex: 9999 }}>
        <Toast show={mostrar} onClose={() => setMostrar(false)} delay={3000} autohide>
          <Toast.Header closeButton={false}>
            <strong className="me-auto">✅ ¡Cuenta creada con éxito!</strong>
          </Toast.Header>
          <Toast.Body>¡Bienvenido a Michi Panadería! Ahora inicia sesión 🐾</Toast.Body>
        </Toast>
      </ToastContainer>

      <h2>Crear Cuenta</h2>

      {error && (
        <div className="mensaje-error" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(enviar)} noValidate>
        {campos.map((c) => (
          <Campo key={c.name} id={c.name} label={c.label} type={c.type} placeholder={c.placeholder}
            autoComplete={c.autoComplete} list={c.name === 'direccion' ? 'comunas' : undefined}
            registro={register(c.name, validaciones[c.name])} error={errors[c.name]} />
        ))}
        <datalist id="comunas">
          {['Maipú', 'Santiago', 'Providencia', 'Ñuñoa', 'La Florida', 'Puente Alto'].map((c) => <option key={c} value={c} />)}
        </datalist>

        <button type="submit" disabled={registrando}>
          {registrando ? 'Registrando...' : 'Registrarse'}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--cafe-carey)' }}>
        ¿Ya tienes cuenta?{' '}
        <Link to="/login" style={{ color: 'var(--naranjo-atigrado)', fontWeight: 'bold' }}>
          Inicia sesión aquí
        </Link>
      </p>
    </div>
  );
}
