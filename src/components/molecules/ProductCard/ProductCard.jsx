import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Toast, ToastContainer } from 'react-bootstrap';
import { useCart } from '../../../context/CartContext';

export function ProductCard({ producto }) {
  const { agregarAlCarrito } = useCart();
  const [mostrar, setMostrar] = useState(false);

  if (!producto) return null;

  const handleAgregar = (e) => {
    e.preventDefault();
    agregarAlCarrito(producto.id);
    setMostrar(true);
  };

  return (
    <div className="caluga">
      <img
        src={producto.img}
        alt={producto.nombre}
        className="caluga-img"
      />

      <h2>{producto.nombre}</h2>
      <p>${producto.precio}</p>

      <Link
        to={`/productos/${producto.id}`}
        className="btn btn-primary"
      >
        Ver más
      </Link>

      <button type="button" onClick={handleAgregar}>
        Agregar al Carrito
      </button>

      <ToastContainer
        position="top-end"
        className="position-fixed p-3"
        style={{ zIndex: 9999 }}
      >
        <Toast
          show={mostrar}
          onClose={() => setMostrar(false)}
          delay={3000}
          autohide
        >
          <Toast.Header closeButton={false}>
            <strong className="me-auto">
              ✅ ¡Producto agregado con éxito!
            </strong>
          </Toast.Header>

          <Toast.Body>
            {producto.nombre} agregado al carrito. 🐾
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </div>
  );
}
