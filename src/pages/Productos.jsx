import { useState, useEffect } from 'react';
import {
  obtenerProductos,
  obtenerCategorias
} from '../services/api';

import { pizzas } from '../data/pizzasData';
import { empanadas } from '../data/empanadasData';
import { cafes } from '../data/cafesData';
import { panes } from '../data/panesData';
import { pasteles } from '../data/pastelesData';
import { ProductGrid } from '../components/organisms/ProductGrid/ProductGrid';

export function Productos() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      obtenerProductos(),
      obtenerCategorias()
    ])
      .then(([listaProductos, listaCategorias]) => {
        setProductos(listaProductos);
        setCategorias(listaCategorias);
      })
      .catch(err => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  const obtenerIdCategoria = producto =>
    producto.idCategoria ??
    producto.categoriaId ??
    producto.categoria?.id;

  const categoriasVisibles = categorias.filter(
    categoria => ![4, 5].includes(Number(categoria.id))
  );

  const productosVisibles = productos.filter(
    producto =>
      ![4, 5].includes(Number(obtenerIdCategoria(producto))) &&
      producto.nombre?.toLowerCase().trim() !== 'marraquemiau'
  );

  const categoriasLocales = [
    { id: 'Michi Pizzas', nombre: 'Michi Pizzas' },
    { id: 'Michi Empanadas', nombre: 'Michi Empanadas' }
  ];

  const todasCategorias = [
    ...categoriasVisibles,
    ...categoriasLocales
  ].map(categoria => ({
    ...categoria,
    nombre: Number(categoria.id) === 3
      ? 'Bebidas y Cafés'
      : categoria.nombre
  }));

  const catalogo = [
    ...productosVisibles,
    ...pizzas,
    ...empanadas,
    ...cafes,
    ...panes,
    ...pasteles
  ];

  const productosFiltrados =
    categoriaSeleccionada === null
      ? catalogo
      : catalogo.filter(producto =>
          producto.categoria === categoriaSeleccionada ||
          (
            obtenerIdCategoria(producto) != null &&
            String(obtenerIdCategoria(producto)) ===
              String(categoriaSeleccionada)
          )
        );

  return (
    <div className="pagina-productos">

      <h1>Nuestros Michi Productos</h1>

      <div className="filtro-categorias">

        <button
          type="button"
          className={`btn-categoria ${
            categoriaSeleccionada === null ? 'activa' : ''
          }`}
          onClick={() => setCategoriaSeleccionada(null)}
        >
          Todos
        </button>

        {todasCategorias.map(categoria => (
          <button
            type="button"
            key={categoria.id}
            className={`btn-categoria ${
              categoriaSeleccionada === categoria.id
                ? 'activa'
                : ''
            }`}
            onClick={() =>
              setCategoriaSeleccionada(categoria.id)
            }
          >
            {categoria.nombre}
          </button>
        ))}

      </div>

      {cargando && <p>Cargando productos...</p>}

      {error && (
        <p className="mensaje-error">{error}</p>
      )}

      {productosFiltrados.length > 0 && (
        <ProductGrid productos={productosFiltrados} />
      )}

      {!cargando && !error &&
        productosFiltrados.length === 0 && (
          <p>No hay productos disponibles en esta categoría. 🐾</p>
        )
      }

    </div>
  );
}
