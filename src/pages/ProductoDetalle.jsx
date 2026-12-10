import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Toast, ToastContainer } from 'react-bootstrap';

import { useCart } from '../context/CartContext';
import productosData from '../data/productosData';
import { pizzas } from '../data/pizzasData';
import { empanadas } from '../data/empanadasData';
import { cafes } from '../data/cafesData';
import { panes } from '../data/panesData';
import { pasteles } from '../data/pastelesData';
import { obtenerProductos } from '../services/api';
import { ProductGrid } from '../components/organisms/ProductGrid/ProductGrid';

export function ProductoDetalle() {
  const { id } = useParams();
  const { agregarAlCarrito } = useCart();

  const [productosAPI, setProductosAPI] = useState([]);
  const [mostrar, setMostrar] = useState(false);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerProductos()
      .then(setProductosAPI)
      .catch(console.error)
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const listaProductos = [
    ...pizzas,
    ...empanadas,
    ...cafes,
    ...panes,
    ...pasteles,
    ...productosData,
    ...productosAPI
  ].filter(Boolean);

  const producto = listaProductos.find(
    p => String(p.id) === String(id)
  );

  if (!producto && cargando) {
    return <p>Cargando producto...</p>;
  }

  if (!producto) {
    return (
      <div className="detalle-producto">
        <h2>Producto no encontrado 🐾</h2>
        <Link to="/productos">
          Volver a los productos
        </Link>
      </div>
    );
  }

  const obtenerIdCategoria = p =>
    p.idCategoria ??
    p.categoriaId ??
    p.categoria?.id;

  const productosLocales = [
    ...pizzas,
    ...empanadas,
    ...cafes,
    ...panes,
    ...pasteles
  ];

  const relacionados =
    typeof producto.categoria === 'string' &&
    productosLocales.some(
      p => p.categoria === producto.categoria
    )
      ? productosLocales.filter(
          p =>
            p.categoria === producto.categoria &&
            String(p.id) !== String(producto.id)
        )
      : productosAPI.filter(
          p =>
            obtenerIdCategoria(producto) != null &&
            String(obtenerIdCategoria(p)) ===
              String(obtenerIdCategoria(producto)) &&
            String(p.id) !== String(producto.id)
        );

  const handleAgregar = () => {
    agregarAlCarrito(producto.id);
    setMostrar(true);
  };

  return (
    <div className="detalle-producto">

      <div className="detalle-principal">

        <div className="detalle-imagen">
          <img
            src={producto.img}
            alt={producto.nombre}
          />
        </div>

        <div className="detalle-info">

          <h1>{producto.nombre}</h1>

          <p>
            {producto.descripcion ||
              'Delicioso producto de nuestra Michi Panadería.'}
          </p>

          <div className="detalle-precio">
            ${Number(producto.precio).toLocaleString('es-CL')}
          </div>

          <button
            type="button"
            className="detalle-btn-carrito"
            onClick={handleAgregar}
          >
            Agregar al Carrito
          </button>

          <Link
            to="/productos"
            className="detalle-volver"
          >
            Ver todos los productos
          </Link>

        </div>

      </div>

      {relacionados.length > 0 && (
        <section className="detalle-relacionados">

          <h2>Productos relacionados</h2>

          <ProductGrid productos={relacionados} />

        </section>
      )}

      <ToastContainer
        position="top-end"
        className="p-3"
        style={{
          position: 'fixed',
          zIndex: 9999
        }}
      >
        <Toast
          show={mostrar}
          onClose={() => setMostrar(false)}
          delay={3000}
          autohide
        >
          <Toast.Header closeButton={false}>
            <strong className="me-auto">
              Michi Panadería 🐾
            </strong>
          </Toast.Header>

          <Toast.Body>
            Producto agregado al carrito correctamente.
          </Toast.Body>
        </Toast>
      </ToastContainer>

    </div>
  );
}
