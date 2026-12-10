import { createContext, useContext, useState, useEffect } from 'react';

import productosData from '../data/productosData';
import { pizzas } from '../data/pizzasData';
import { empanadas } from '../data/empanadasData';
import { cafes } from '../data/cafesData';
import { panes } from '../data/panesData';
import { pasteles } from '../data/pastelesData';
import { obtenerProductos } from '../services/api';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [productosAPI, setProductosAPI] = useState([]);

  const [carrito, setCarrito] = useState(() => {
    try {
      const guardado = JSON.parse(
        localStorage.getItem('carritoV2')
      );

      return Array.isArray(guardado) ? guardado : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    obtenerProductos()
      .then(setProductosAPI)
      .catch(console.error);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      'carritoV2',
      JSON.stringify(carrito)
    );
  }, [carrito]);

  const catalogo = [
    ...productosAPI,
    ...pizzas,
    ...empanadas,
    ...cafes,
    ...panes,
    ...pasteles,
    ...productosData
  ].filter(Boolean);

  const agregarAlCarrito = id => {
    setCarrito(prev => {
      const existe = prev.find(
        item => String(item.id) === String(id)
      );

      if (existe) {
        return prev.map(item =>
          String(item.id) === String(id)
            ? {
                ...item,
                cantidad: Number(item.cantidad) + 1
              }
            : item
        );
      }

      return [...prev, { id, cantidad: 1 }];
    });
  };

  const eliminarDelCarrito = id => {
    setCarrito(prev =>
      prev.filter(
        item => String(item.id) !== String(id)
      )
    );
  };

  const actualizarCantidad = (id, cantidad) => {
    const nuevaCantidad = Number(cantidad);

    if (!Number.isInteger(nuevaCantidad)) return;

    if (nuevaCantidad <= 0) {
      eliminarDelCarrito(id);
      return;
    }

    setCarrito(prev =>
      prev.map(item =>
        String(item.id) === String(id)
          ? { ...item, cantidad: nuevaCantidad }
          : item
      )
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const carritoDetalle = carrito
    .map(item => {
      const producto = catalogo.find(
        p => String(p.id) === String(item.id)
      );

      if (!producto) return null;

      const precio = Number(producto.precio);
      const cantidad = Number(item.cantidad);

      if (
        !Number.isFinite(precio) ||
        !Number.isInteger(cantidad) ||
        cantidad <= 0
      ) {
        return null;
      }

      return {
        ...producto,
        precio,
        cantidad,
        subtotal: precio * cantidad
      };
    })
    .filter(Boolean);

  const total = carritoDetalle.reduce(
    (suma, item) => suma + item.subtotal,
    0
  );

  const cantidadTotal = carritoDetalle.reduce(
    (suma, item) => suma + item.cantidad,
    0
  );

  return (
    <CartContext.Provider
      value={{
        carrito: carritoDetalle,
        carritoDetalle,
        agregarAlCarrito,
        eliminarDelCarrito,
        actualizarCantidad,
        vaciarCarrito,
        total,
        totalPrecio: total,
        cantidadTotal, totalItems: cantidadTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);

