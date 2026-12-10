import { useState, useEffect } from 'react';
import { Button } from '../../atoms/Button/Button';

const VACIO = { nombre: '', descripcion: '', precio: '', stock: '', imagenUrl: '', idCategoria: '' };

export function AdminProductForm({ productoEditando, categorias, onSave, onCancel }) {
  const [f, setF] = useState(VACIO);

  useEffect(() => {
    setF(
      productoEditando
        ? {
            nombre: productoEditando.nombre ?? '',
            descripcion: productoEditando.descripcion ?? '',
            precio: productoEditando.precio ?? '',
            stock: productoEditando.stock ?? '',
            imagenUrl: productoEditando.imagenUrl ?? '',
            idCategoria: productoEditando.idCategoria ?? ''
          }
        : VACIO
    );
  }, [productoEditando]);

  const cambiar = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSave({
      nombre: f.nombre.trim(),
      descripcion: f.descripcion.trim() || null,
      precio: Number(f.precio),
      stock: Number(f.stock),
      imagenUrl: f.imagenUrl.trim() || '/Imagenes/michipancito.webp',
      activo: true,
      categoria: { id: Number(f.idCategoria) }
    });
    if (ok && !productoEditando) setF(VACIO);
  };

  return (
    <section id="nuevo-producto" className="admin-cartas">
      <h2>{productoEditando ? 'Editar Producto' : 'Nuevo Producto'}</h2>
      <form onSubmit={handleSubmit} className="admin-forma">
        <div className="forma-grupo">
          <label htmlFor="nombre-producto">Nombre del Producto:</label>
          <input id="nombre-producto" name="nombre" type="text" placeholder="Ej. Michi Pastelito"
            value={f.nombre} onChange={cambiar} required />
        </div>

        <div className="forma-grupo">
          <label htmlFor="descripcion-producto">Descripción:</label>
          <input id="descripcion-producto" name="descripcion" type="text"
            value={f.descripcion} onChange={cambiar} />
        </div>

        <div className="forma-grupo">
          <label htmlFor="precio-producto">Precio ($):</label>
          <input id="precio-producto" name="precio" type="number" min="0" placeholder="Ej. 3500"
            value={f.precio} onChange={cambiar} required />
        </div>

        <div className="forma-grupo">
          <label htmlFor="stock-producto">Stock:</label>
          <input id="stock-producto" name="stock" type="number" min="0" placeholder="Ej. 20"
            value={f.stock} onChange={cambiar} required />
        </div>

        <div className="forma-grupo">
          <label htmlFor="categoria-producto">Categoría:</label>
          <select id="categoria-producto" name="idCategoria" value={f.idCategoria}
            onChange={cambiar} required>
            <option value="">Selecciona una categoría</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>{c.nombre}</option>
            ))}
          </select>
        </div>

        <div className="forma-grupo">
          <label htmlFor="imagen-producto">URL de la imagen (opcional):</label>
          <input id="imagen-producto" name="imagenUrl" type="text" placeholder="https://... o /Imagenes/pan.webp"
            value={f.imagenUrl} onChange={cambiar} />
        </div>

        <div className="acciones-forma">
          <Button type="submit">{productoEditando ? 'Actualizar' : 'Guardar Producto'}</Button>
          {productoEditando && (
            <Button variant="danger" onClick={onCancel}>Cancelar</Button>
          )}
        </div>
      </form>
    </section>
  );
}
