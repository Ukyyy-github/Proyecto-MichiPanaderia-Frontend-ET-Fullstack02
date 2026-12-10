import { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { Button } from '../../atoms/Button/Button';
import { obtenerBoletas, obtenerDetallesBoleta } from '../../../services/api';

const clp = (n) => `$${Number(n ?? 0).toLocaleString('es-CL')}`;

// Lista de órdenes (boletas) con su detalle. Lo usan el Vendedor y el Administrador.
export function OrdenesPanel() {
  const [boletas, setBoletas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [seleccionada, setSeleccionada] = useState(null);
  const [detalles, setDetalles] = useState([]);
  const [cargandoDetalle, setCargandoDetalle] = useState(false);

  useEffect(() => {
    obtenerBoletas()
      .then((lista) => setBoletas([...lista].sort((a, b) => b.id - a.id)))
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, []);

  const verDetalle = async (boleta) => {
    setSeleccionada(boleta);
    setDetalles([]);
    setCargandoDetalle(true);
    try {
      setDetalles(await obtenerDetallesBoleta(boleta.id));
    } catch (e) {
      setError(e.message);
    } finally {
      setCargandoDetalle(false);
    }
  };

  return (
    <section id="ordenes" className="admin-cartas">
      <div className="header-cartas">
        <h2>Órdenes</h2>
      </div>

      {error && <div className="mensaje-error">{error}</div>}
      {cargando && <p>Cargando órdenes...</p>}

      <div className="tabla-scroll">
      <table className="admin-tabla">
        <thead>
          <tr>
            <th>N° Boleta</th>
            <th>Fecha</th>
            <th>Cliente</th>
            <th>Local</th>
            <th>Total</th>
            <th>Estado</th>
            <th>Detalle</th>
          </tr>
        </thead>
        <tbody>
          {!cargando && boletas.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: 'center' }}>No hay órdenes registradas.</td>
            </tr>
          ) : (
            boletas.map((b) => (
              <tr key={b.id}>
                <td>{b.numeroBoleta}</td>
                <td>{b.fechaEmision ? new Date(b.fechaEmision).toLocaleString('es-CL') : '-'}</td>
                <td>{b.nombreUsuario}</td>
                <td>{b.nombreLocal}</td>
                <td>{clp(b.total)}</td>
                <td>{b.estado}</td>
                <td>
                  <Button onClick={() => verDetalle(b)}>Ver detalle</Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>

      <Modal show={!!seleccionada} onHide={() => setSeleccionada(null)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Boleta {seleccionada?.numeroBoleta}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {seleccionada && (
            <p>
              <strong>Cliente:</strong> {seleccionada.nombreUsuario} · <strong>Local:</strong>{' '}
              {seleccionada.nombreLocal} · <strong>Entrega:</strong> {seleccionada.tipoEntrega}
            </p>
          )}
          {cargandoDetalle ? (
            <p>Cargando detalle...</p>
          ) : (
            <div className="tabla-scroll">
            <table className="admin-tabla">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Precio unit.</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {detalles.map((d) => (
                  <tr key={d.id}>
                    <td>{d.nombreProducto}</td>
                    <td>{d.cantidad}</td>
                    <td>{clp(d.precioUnitario)}</td>
                    <td>{clp(d.subtotalLinea)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          )}
          {seleccionada && (
            <p style={{ textAlign: 'right', marginTop: '1rem' }}>
              Subtotal: {clp(seleccionada.subtotal)} · IVA: {clp(seleccionada.iva)} ·{' '}
              <strong>Total: {clp(seleccionada.total)}</strong>
            </p>
          )}
        </Modal.Body>
      </Modal>
    </section>
  );
}
