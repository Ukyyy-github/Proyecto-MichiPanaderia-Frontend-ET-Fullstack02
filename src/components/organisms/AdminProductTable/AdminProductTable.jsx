import { Button } from '../../atoms/Button/Button';

export function AdminProductTable({ productos, onEdit, onDelete }) {
  return (
    <section id="mostrar-productos" className="admin-cartas">
      <div className="header-cartas">
        <h2>Mostrar Productos</h2>
        <a href="#nuevo-producto" className="btn-action">+ Nuevo Producto</a>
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
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>
                <img src={prod.img} alt={prod.nombre}
                  style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
              </td>
              <td>{prod.nombre}</td>
              <td>{prod.nombreCategoria}</td>
              <td>${Number(prod.precio).toLocaleString('es-CL')}</td>
              <td>{prod.stock}</td>
              <td>
                <Button onClick={() => onEdit(prod)}>Editar</Button>{' '}
                <Button variant="danger" onClick={() => onDelete(prod)}>Eliminar</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </section>
  );
}
