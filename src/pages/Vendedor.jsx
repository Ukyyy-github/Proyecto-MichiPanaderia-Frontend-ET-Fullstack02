import { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/atoms/Button/Button';
import { OrdenesPanel } from '../components/organisms/OrdenesPanel/OrdenesPanel';
import { useAuth } from '../context/AuthContext';
import { obtenerProductos } from '../services/api';

// Vista del Vendedor: SOLO puede ver productos (lista y detalle) y órdenes (lista y detalle).
export function Vendedor() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState('');
  const [seleccionado, setSeleccionado] = useState(null);

  useEffect(() => {
    obtenerProductos().then(setProductos).catch((e) => setError(e.message));
  }, []);

  const cerrarSesion = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="admin-body">
      <div className="admin-estructura">
        <aside className="admin-menu lateral">
          <nav className="admin-menu">
            <div className="menu-grupo">
              <h3>🧑‍🍳 Panel Vendedor</h3>
              <span className="menu-item" style={{ fontSize: '0.8rem' }}>👤 {usuario?.email}</span>
              <a href="#productos" className="menu-item">Productos</a>
              <a href="#ordenes" className="menu-item">Órdenes</a>
            </div>
            <div className="menu-grupo" style={{ marginTop: '20px' }}>
              <button
                onClick={cerrarSesion}
                className="menu-item"
                style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}
              >
                🚪 Cerrar sesión
              </button>
            </div>
          </nav>
        </aside>

        <main className="admin-contenido">
          {error && <div className="mensaje-error">{error}</div>}

          <section id="productos" className="admin-cartas">
            <div className="header-cartas">
              <h2>Productos</h2>
            </div>
            <div className="tabla-scroll">
            <table className="admin-tabla">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Imagen</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Detalle</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>
                      <img src={p.img} alt={p.nombre} style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                    </td>
                    <td>{p.nombre}</td>
                    <td>{p.nombreCategoria}</td>
                    <td>${Number(p.precio).toLocaleString('es-CL')}</td>
                    <td>{p.stock}</td>
                    <td><Button onClick={() => setSeleccionado(p)}>Ver detalle</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </section>

          <OrdenesPanel />
        </main>
      </div>

      <Modal show={!!seleccionado} onHide={() => setSeleccionado(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{seleccionado?.nombre}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {seleccionado && (
            <>
              <img src={seleccionado.img} alt={seleccionado.nombre}
                style={{ width: '100%', maxHeight: '220px', objectFit: 'cover', borderRadius: '8px' }} />
              <p style={{ marginTop: '1rem' }}>{seleccionado.descripcion || 'Sin descripción.'}</p>
              <p><strong>Categoría:</strong> {seleccionado.nombreCategoria}</p>
              <p><strong>Precio:</strong> ${Number(seleccionado.precio).toLocaleString('es-CL')}</p>
              <p><strong>Stock:</strong> {seleccionado.stock} · <strong>Disponible:</strong> {seleccionado.activo ? 'Sí' : 'No'}</p>
            </>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
}
