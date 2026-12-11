import { renderHook, act, waitFor } from '@testing-library/react';
import { CartProvider, useCart } from '../src/context/CartContext';

describe('Carrito', () => {
  beforeEach(() => {
    const productos = [{ id: 99999, nombre: 'Pan de prueba', precio: 1000 }];
    spyOn(window, 'fetch').and.resolveTo(new Response(JSON.stringify(productos)));
  });

  it('agrega, actualiza y elimina productos calculando el total', async () => {
    const { result } = renderHook(() => useCart(), { wrapper: CartProvider });
    act(() => result.current.agregarAlCarrito(99999));
    await waitFor(() => { if (!result.current.total) throw new Error('catálogo sin cargar'); });
    expect(result.current.total).toBe(1000);
    act(() => result.current.actualizarCantidad(99999, 3));
    expect(result.current.total).toBe(3000);
    expect(result.current.cantidadTotal).toBe(3);
    act(() => result.current.actualizarCantidad(99999, 0));
    expect(result.current.carrito.length).toBe(0);
  });
});
