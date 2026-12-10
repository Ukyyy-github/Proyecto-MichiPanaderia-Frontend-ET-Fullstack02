import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { obtenerLocales, obtenerProductos, crearBoleta, crearDetalle } from '../services/api';

export function Carrito() {
  const {
    carrito,
    eliminarDelCarrito,
    actualizarCantidad,
    vaciarCarrito,
    totalPrecio
  } = useCart();

  const [seleccionados, setSeleccionados] = useState([]);

  const { usuario } = useAuth();
  const navigate = useNavigate();
  const [locales, setLocales] = useState([]);
  const [idLocal, setIdLocal] = useState('');
  const [procesando, setProcesando] = useState(false);
  const [resultado, setResultado] = useState(null); // { tipo: 'ok' | 'error', texto }

  useEffect(() => {
    obtenerLocales()
      .then((lista) => {
        setLocales(lista);
        if (lista.length > 0) setIdLocal(String(lista[0].id));
      })
      .catch(() => {});
  }, []);

  // Checkout: crea la boleta y un detalle por producto en el backend (requiere sesión)
  const finalizarCompra = async () => {
    if (!usuario) {
      navigate('/login', { state: { desde: '/carrito' } });
      return;
    }
    if (!idLocal) {
      setResultado({ tipo: 'error', texto: 'Selecciona el local donde retirarás tu pedido.' });
      return;
    }

    // Solo los productos que existen en la base de datos (id numérico) se pueden registrar
    const enBD = carrito.filter((item) => Number.isInteger(Number(item.id)));
    const fueraDeBD = carrito.filter((item) => !Number.isInteger(Number(item.id)));
    if (enBD.length === 0) {
      setResultado({
        tipo: 'error',
        texto: 'Estos productos aún no están registrados en la base de datos, por eso no se pueden comprar.'
      });
      return;
    }

    setProcesando(true);
    setResultado(null);
    try {
      // 1) Revisa stock actual antes de crear nada
      const actuales = await obtenerProductos();
      for (const item of enBD) {
        const p = actuales.find((x) => x.id === Number(item.id));
        if (!p || !p.activo) throw new Error(`"${item.nombre}" ya no está disponible.`);
        if (p.stock < item.cantidad) {
          throw new Error(`Stock insuficiente de "${item.nombre}". Quedan ${p.stock} unidades.`);
        }
      }

      // 2) Totales (los precios incluyen IVA 19%)
      const total = enBD.reduce((suma, item) => suma + item.subtotal, 0);
      const iva = Math.round(total - total / 1.19);

      // 3) Boleta
      const boleta = await crearBoleta({
        numeroBoleta: `B-${Date.now()}`,
        subtotal: total - iva,
        iva,
        total,
        estado: 'PAGADO',
        tipoEntrega: 'RETIRO_LOCAL',
        usuario: { id: usuario.id },
        local: { id: Number(idLocal) }
      });

      // 4) Un detalle por producto (el backend fija el precio y descuenta el stock)
      for (const item of enBD) {
        await crearDetalle({
          cantidad: item.cantidad,
          boleta: { id: boleta.id },
          producto: { id: Number(item.id) }
        });
      }

      enBD.forEach((item) => eliminarDelCarrito(item.id));
      setSeleccionados([]);
      setResultado({
        tipo: 'ok',
        texto:
          `¡Compra realizada! Tu boleta es ${boleta.numeroBoleta}.` +
          (fueraDeBD.length > 0
            ? ` ${fueraDeBD.length} producto(s) del catálogo local no se registraron.`
            : '')
      });
    } catch (e) {
      setResultado({ tipo: 'error', texto: e.message });
    } finally {
      setProcesando(false);
    }
  };

  const avisoCompra = resultado && (
    <div
      className={resultado.tipo === 'error' ? 'mensaje-error' : ''}
      role="alert"
      style={resultado.tipo === 'ok'
        ? { background: '#e6f4ea', padding: '0.75rem', borderRadius: '8px', margin: '1rem 0' }
        : undefined}
    >
      {resultado.texto}
    </div>
  );

  const seleccionarProducto = (id) => {
    setSeleccionados(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const todosSeleccionados =
    carrito.length > 0 &&
    carrito.every(item => seleccionados.includes(item.id));

  const seleccionarTodos = () => {
    setSeleccionados(
      todosSeleccionados ? [] : carrito.map(item => item.id)
    );
  };

  const eliminarSeleccionados = () => {
    seleccionados.forEach(id => eliminarDelCarrito(id));
    setSeleccionados([]);
  };

  const eliminarProducto = (id) => {
    eliminarDelCarrito(id);
    setSeleccionados(prev => prev.filter(item => item !== id));
  };

  const eliminarTodo = () => {
    vaciarCarrito();
    setSeleccionados([]);
  };

  const formatoPrecio = (precio) =>
    precio.toLocaleString('es-CL');

  if (!carrito || carrito.length === 0) {
    return (
      <div className="carrito-container"
        style={{ textAlign: 'center', padding: '3rem 1rem' }}>
        <h2>Tu Carrito de Compras</h2>
        {avisoCompra}
        <p>El carrito está vacío. ¡Agrega unos michipanes! 🐾</p>
      </div>
    );
  }

  return (
    <div className="carrito-container">

      <h2 style={{
        color: 'var(--cafe-carey)',
        borderBottom: '3px solid var(--salmon-principal)',
        paddingBottom: '0.5rem'
      }}>
        Tu Carrito de Compras
      </h2>

      <div className="d-flex flex-wrap gap-2 align-items-center my-3">

        <label className="me-auto">
          <input
            type="checkbox"
            className="form-check-input me-2"
            checked={todosSeleccionados}
            onChange={seleccionarTodos}
          />
          Seleccionar todos
        </label>

        <button
          className="btn btn-outline-danger btn-sm"
          disabled={!carrito.some(item =>
            seleccionados.includes(item.id)
          )}
          onClick={eliminarSeleccionados}
        >
          Eliminar seleccionados
        </button>

        <button
          className="btn btn-outline-danger btn-sm"
          onClick={eliminarTodo}
        >
          Vaciar carrito
        </button>

      </div>

      <div className="carrito-lista">

        {carrito.map(item => (

          <div key={item.id} className="carrito-item">

            <input
              type="checkbox"
              className="form-check-input me-2"
              aria-label={`Seleccionar ${item.nombre}`}
              checked={seleccionados.includes(item.id)}
              onChange={() => seleccionarProducto(item.id)}
            />

            <img
              src={item.img}
              alt={item.nombre}
              className="carrito-item-img"
            />

            <div className="carrito-item-detalles">

              <h3>{item.nombre}</h3>

              <span className="precio-unitario">
                ${formatoPrecio(item.precio)} c/u
              </span>

              <span>
                Subtotal: ${formatoPrecio(item.subtotal)}
              </span>

            </div>

            <div className="carrito-item-acciones">

              <div className="d-flex align-items-center gap-2">

                <button
                  className="btn btn-outline-secondary btn-sm"
                  aria-label={`Disminuir cantidad de ${item.nombre}`}
                  onClick={() =>
                    item.cantidad === 1
                      ? eliminarProducto(item.id)
                      : actualizarCantidad(item.id, item.cantidad - 1)
                  }
                >
                  −
                </button>

                <strong>{item.cantidad}</strong>

                <button
                  className="btn btn-outline-secondary btn-sm"
                  aria-label={`Aumentar cantidad de ${item.nombre}`}
                  onClick={() =>
                    actualizarCantidad(item.id, item.cantidad + 1)
                  }
                >
                  +
                </button>

              </div>

              <button
                className="btn-eliminar"
                onClick={() => eliminarProducto(item.id)}
              >
                Eliminar
              </button>

            </div>

          </div>

        ))}

      </div>

      <div className="carrito-resumen">

        <h3>Total: ${formatoPrecio(totalPrecio)}</h3>

        {avisoCompra}

        {usuario && locales.length > 0 && (
          <div className="forma-grupo" style={{ margin: '1rem 0' }}>
            <label htmlFor="local-retiro">Retiro en local:</label>
            <select id="local-retiro" value={idLocal} onChange={(e) => setIdLocal(e.target.value)}>
              {locales.map((l) => (
                <option key={l.id} value={l.id}>{l.nombre}</option>
              ))}
            </select>
          </div>
        )}

        <button className="btn-action" onClick={finalizarCompra} disabled={procesando}>
          {procesando ? 'Procesando...' : usuario ? 'Proceder al Pago' : 'Inicia sesión para pagar'}
        </button>

      </div>

    </div>
  );
}
