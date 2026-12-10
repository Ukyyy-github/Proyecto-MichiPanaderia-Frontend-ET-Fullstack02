import { useState } from 'react';
import { useNavigate, useLocation, Link, Navigate } from 'react-router-dom';
import { Toast, ToastContainer } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { ROLES, rutaInicio } from '../services/roles';

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { usuario, login } = useAuth();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [mostrar, setMostrar] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [ingresando, setIngresando] = useState(false);

  if (usuario && !ingresando) {
    return <Navigate to={rutaInicio(usuario.rol)} replace />;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (ingresando) return;

    if (!formData.email.includes('@')) {
      setError('Por favor ingresa un correo electrónico válido.');
      return;
    }

    setIngresando(true);
    try {

      const datos = await login(formData.email.trim().toLowerCase(), formData.password);

      setMensaje(
        datos.rol === ROLES.ADMIN
          ? '¡Bienvenido Administrador!'
          : datos.rol === ROLES.VENDEDOR
            ? '¡Bienvenido Vendedor!'
            : '¡Bienvenido a Michi Panadería! 🐾'
      );
      setMostrar(true);

      const destino = location.state?.desde || rutaInicio(datos.rol);
      setTimeout(() => navigate(destino, { replace: true }), 1200);
    } catch (err) {
      setError(err.message || 'No se pudo iniciar sesión.');
      setIngresando(false);
    }
  };

  return (
    <div className="login-page">
      <ToastContainer position="top-end" className="position-fixed p-3" style={{ zIndex: 9999 }}>
        <Toast show={mostrar} onClose={() => setMostrar(false)} delay={3000} autohide>
          <Toast.Header closeButton={false}>
            <strong className="me-auto">✅ ¡Sesión iniciada con éxito!</strong>
          </Toast.Header>
          <Toast.Body>{mensaje}</Toast.Body>
        </Toast>
      </ToastContainer>

      <h2>Iniciar Sesión</h2>

      {error && <div className="mensaje-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="forma-grupo">
          <label htmlFor="email">Correo electrónico</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="ejemplo@michi.com"
            required
          />
        </div>

        <div className="forma-grupo">
          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />
        </div>

        <button type="submit" disabled={ingresando}>
          {ingresando ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--cafe-carey)' }}>
        ¿Aún no tienes cuenta?{' '}
        <Link to="/registro" style={{ color: 'var(--naranjo-atigrado)', fontWeight: 'bold' }}>
          Regístrate aquí
        </Link>
      </p>
    </div>
  );
}
