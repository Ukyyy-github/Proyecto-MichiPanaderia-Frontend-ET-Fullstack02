import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer id="footer" className="site-footer">
      <div className="site-footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-brand-title">
            <span>🐱</span>
            <strong>Michi Panadería</strong>
          </Link>
          <p className="footer-brand-desc">
            Panes artesanales, pastelería, empanadas y café recién preparado.
            Hecho con dedicación y aprobado por michis exigentes.
          </p>
        </div>

        <div className="footer-col">
          <h4>Navegación</h4>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/productos">Productos</Link></li>
            <li><Link to="/carrito">Mi Carrito</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Información y Ayuda</h4>
          <ul>
            <li><Link to="/locales">📍 Nuestros Locales</Link></li>
            <li><Link to="/contactos">✉️ Contactos</Link></li>
            <li><Link to="/terminos">📜 Términos y Condiciones</Link></li>
          </ul>
        </div>
      </div>

      <div className="site-footer-content">
        <p>© 2026 Michi Panadería - Todos los derechos reservados</p>
        <div className="footer-links">
          <Link to="/locales">Locales</Link>
          <Link to="/contactos">Contactos</Link>
          <Link to="/terminos">Términos y Condiciones</Link>
        </div>
      </div>
    </footer>
  );
}