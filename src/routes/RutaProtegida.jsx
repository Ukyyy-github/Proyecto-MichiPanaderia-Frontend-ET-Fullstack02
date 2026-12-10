import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { rutaInicio } from '../services/roles';

// Uso: <RutaProtegida roles={[ROLES.ADMIN]}> ...contenido... </RutaProtegida>
// - Sin sesión                   -> /login
// - Con sesión, rol no permitido -> a la página de inicio de su propio rol
export function RutaProtegida({ roles, children }) {
  const { usuario, cargando } = useAuth();
  const location = useLocation();

  if (cargando) {
    return <p style={{ textAlign: 'center', padding: '3rem' }}>Verificando sesión...</p>;
  }
  if (!usuario) {
    return <Navigate to="/login" replace state={{ desde: location.pathname }} />;
  }
  if (roles && !roles.includes(usuario.rol)) {
    return <Navigate to={rutaInicio(usuario.rol)} replace />;
  }
  return children;
}
