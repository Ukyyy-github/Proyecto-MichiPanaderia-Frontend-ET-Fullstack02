import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Toast, ToastContainer } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const campos = [
  { name: 'nombre', label: 'Nombre', type: 'text', placeholder: 'Tu nombre', required: true },
  { name: 'apellido', label: 'Apellido', type: 'text', placeholder: 'Tu apellido', required: true },
  { name: 'email', label: 'Correo electrónico', type: 'email', placeholder: 'ejemplo@michi.com', required: true },
  { name: 'telefono', label: 'Teléfono (opcional)', type: 'tel', placeholder: '+56 9 1234 5678', required: false },
  { name: 'direccion', label: 'Dirección (opcional)', type: 'text', placeholder: 'Calle 123, Comuna', required: false },
  { name: 'password', label: 'Contraseña (mínimo 6 caracteres)', type: 'password', placeholder: '••••••••', required: true },
  { name: 'confirmPassword', label: 'Confirmar contraseña', type: 'password', placeholder: '••••••••', required: true }
];

export function Registro() {
  const navigate = useNavigate();
  const { registrar } = useAuth();

  const [formData, setFormData] = useState({
    nombre: '', apellido: '', email: '', telefono: '', direccion: '', password: '', confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [mostrar, setMostrar] = useState(false);
  const [registrando, setRegistrando] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (registrando) return;

    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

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

      <form onSubmit={handleSubmit}>
        {campos.map((c) => (
          <div className="forma-grupo" key={c.name}>
            <label htmlFor={c.name}>{c.label}</label>
            <input
              type={c.type}
              id={c.name}
              name={c.name}
              value={formData[c.name]}
              onChange={handleChange}
              placeholder={c.placeholder}
              required={c.required}
            />
          </div>
        ))}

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
