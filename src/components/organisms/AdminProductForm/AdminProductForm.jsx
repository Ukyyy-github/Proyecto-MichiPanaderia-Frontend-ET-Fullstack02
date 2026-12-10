import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Campo } from '../../atoms/Campo/Campo';
import { reglas } from '../../../services/reglas';
import { Button } from '../../atoms/Button/Button';

const VACIO = { nombre: '', descripcion: '', precio: '', stock: '', imagenUrl: '', idCategoria: '' };

export function AdminProductForm({ productoEditando, categorias, onSave, onCancel }) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ mode: 'onTouched', defaultValues: VACIO });

  useEffect(() => {
    reset(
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
  }, [productoEditando, reset]);

  const enviar = async (f) => {
    const ok = await onSave({
      nombre: f.nombre.trim(),
      descripcion: f.descripcion.trim() || null,
      precio: Number(f.precio),
      stock: Number(f.stock),
      imagenUrl: f.imagenUrl.trim() || '/Imagenes/michipancito.webp',
      activo: true,
      categoria: { id: Number(f.idCategoria) }
    });
    if (ok && !productoEditando) reset(VACIO);
  };

  return (
    <section id="nuevo-producto" className="admin-cartas">
      <h2>{productoEditando ? 'Editar Producto' : 'Nuevo Producto'}</h2>
      <form onSubmit={handleSubmit(enviar)} noValidate className="admin-forma">
        <Campo id="nombre-producto" label="Nombre del Producto:" registro={register('nombre', { validate: (v) => v.trim().length >= 3 || 'Mínimo 3 caracteres.', maxLength: { value: 100, message: 'Máximo 100 caracteres.' } })} error={errors.nombre} placeholder="Ej. Michi Pastelito" />
        <Campo id="descripcion-producto" label="Descripción:" registro={register('descripcion', { maxLength: { value: 255, message: 'Máximo 255 caracteres.' } })} error={errors.descripcion} />
        <Campo id="precio-producto" label="Precio ($):" registro={register('precio', { required: 'Ingresa el precio.', min: { value: 0, message: 'No puede ser negativo.' }, validate: (v) => Number.isInteger(Number(v)) || 'Debe ser un número entero.' })} error={errors.precio} type="number" min="0" placeholder="Ej. 3500" />
        <Campo id="stock-producto" label="Stock:" registro={register('stock', { required: 'Ingresa el stock.', min: { value: 0, message: 'No puede ser negativo.' }, validate: (v) => Number.isInteger(Number(v)) || 'Debe ser un número entero.' })} error={errors.stock} type="number" min="0" placeholder="Ej. 20" />
        <Campo id="categoria-producto" as="select" label="Categoría:" error={errors.idCategoria}
          registro={register('idCategoria', { required: 'Selecciona una categoría.' })}>
          <option value="">Selecciona una categoría</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </Campo>
        <Campo id="imagen-producto" label="URL de la imagen (opcional):" registro={register('imagenUrl', { pattern: { value: /^$|^\s*(https?:\/\/|\/)\S+\s*$/, message: 'Debe comenzar con https:// o /' } })} error={errors.imagenUrl} placeholder="https://... o /Imagenes/pan.webp" />
        <div className="acciones-forma">
          <Button type="submit" disabled={isSubmitting}>{productoEditando ? 'Actualizar' : 'Guardar Producto'}</Button>
          {productoEditando && (
            <Button variant="danger" onClick={onCancel}>Cancelar</Button>
          )}
        </div>
      </form>
    </section>
  );
}
