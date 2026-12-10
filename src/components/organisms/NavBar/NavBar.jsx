import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import { useAuth } from '../../../context/AuthContext';
import { ROLES } from '../../../services/roles';

export function Navbar() {
  const { totalItems } = useCart();
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const cerrarMenu = () => setMenuAbierto(false);

  const isLoggedIn = Boolean(usuario);
  const isAdmin = usuario?.rol === ROLES.ADMIN;
  const isVendedor = usuario?.rol === ROLES.VENDEDOR;
  const displayName = usuario?.nombre || usuario?.username || usuario?.email;

  const handleLogout = () => {
    if (logout) logout();
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <header id="header" className="site-header">
      <div className="site-header-inner">
        {/* Fila superior: eslogan + sesión y roles */}
        <div className="user-access">
          <span className="header-tagline">🥐 Panadería artesanal con cariño gatuno</span>

          <div className="user-access-actions">
            {isLoggedIn && isAdmin && (
              <Link to="/admin" className="btn-admin">
                ⚙️ Acceso Admin
              </Link>
            )}

            {isLoggedIn && isVendedor && (
              <Link to="/vendedor" className="btn-admin btn-vendedor">
                🧾 Panel Vendedor
              </Link>
            )}

            {!isLoggedIn ? (
              <>
                <Link to="/login">Iniciar sesión</Link>
                <span className="sep">|</span>
                <Link to="/registro" className="link-registro">Registrar usuario</Link>
              </>
            ) : (
              <>
                {displayName && (
                  <span className="user-greeting">🐾 Hola, <strong>{displayName}</strong></span>
                )}
                <button onClick={handleLogout} className="btn-logout">
                  Cerrar sesión
                </button>
              </>
            )}
          </div>
        </div>

        {/* Fila principal: Marca + Navegación + Carrito */}
        <div className="header-main-row">
          <Link to="/" className="brand-link">
            <span className="brand-badge" aria-hidden="true">🐱</span>
            <div className="brand-info">
              <span className="brand-name">Michi Panadería</span>
              <span className="brand-sub">Horneado fresco cada día</span>
            </div>
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-label="Abrir menú de navegación"
            aria-expanded={menuAbierto}
            aria-controls="nav-principal"
            onClick={() => setMenuAbierto((v) => !v)}
          >
            {menuAbierto ? '✕' : '☰'}
          </button>

          <nav
            id="nav-principal"
            className={`nav-links${menuAbierto ? ' abierto' : ''}`}
            aria-label="Navegación principal"
            onClick={cerrarMenu}
          >
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Inicio
            </NavLink>
            <NavLink to="/productos" className={({ isActive }) => (isActive ? 'active' : '')}>
              Productos
            </NavLink>
            <NavLink to="/locales" className={({ isActive }) => (isActive ? 'active' : '')}>
              Locales
            </NavLink>
            <NavLink to="/contactos" className={({ isActive }) => (isActive ? 'active' : '')}>
              Contactos
            </NavLink>
            <Link to="/carrito" className="cart-link cart-link-right">
              🛒 Carrito <span className="cart-count">{totalItems}</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}