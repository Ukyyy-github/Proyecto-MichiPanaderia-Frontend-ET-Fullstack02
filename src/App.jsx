import './App.css';

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/templates/MainLayout/MainLayout';

import { Home } from './pages/Home';
import { Productos } from './pages/Productos';
import { ProductoDetalle } from './pages/ProductoDetalle';
import { Carrito } from './pages/Carrito';
import { Admin } from './pages/Admin';
import { Vendedor } from './pages/Vendedor';
import { Login } from './pages/Login';
import { Contactos } from './pages/Contactos';
import { Locales } from './pages/Locales';
import { Terminos } from './pages/Terminos';
import { Registro } from './pages/Registro';
import { RutaProtegida } from './routes/RutaProtegida';
import { useAuth } from './context/AuthContext';
import { ROLES } from './services/roles';

// La tienda es para clientes y administradores: el vendedor solo ve su panel.
function Tienda({ children }) {
  const { usuario } = useAuth();
  if (usuario?.rol === ROLES.VENDEDOR) return <Navigate to="/vendedor" replace />;
  return <MainLayout>{children}</MainLayout>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/admin"
          element={
            <RutaProtegida roles={[ROLES.ADMIN]}>
              <Admin />
            </RutaProtegida>
          }
        />

        <Route
          path="/vendedor"
          element={
            <RutaProtegida roles={[ROLES.VENDEDOR]}>
              <Vendedor />
            </RutaProtegida>
          }
        />

        <Route
          path="/*"
          element={
            <Tienda>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/productos" element={<Productos />} />
                <Route path="/productos/:id" element={<ProductoDetalle />} />
                <Route path="/carrito" element={<Carrito />} />
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Registro />} />
                <Route path="/contactos" element={<Contactos />} />
                <Route path="/locales" element={<Locales />} />
                <Route path="/terminos" element={<Terminos />} />
              </Routes>
            </Tienda>
          }
        />
      </Routes>
    </Router>
  );
}
