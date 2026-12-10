import { Button } from '../../atoms/Button/Button';
import { etiquetaRol } from '../../../services/roles';

export function AdminUserTable({ usuarios, onDeleteUser }) {
  return (
    <section id="mostrar-usuarios" className="admin-cartas">
      <div className="header-cartas">
        <h2>Mostrar Usuarios</h2>
        <a href="#nuevo-usuario" className="btn-action">+ Nuevo Usuario</a>
      </div>

      <div className="tabla-scroll">
      <table className="admin-tabla">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center' }}>No hay usuarios registrados.</td>
            </tr>
          ) : (
            usuarios.map((usr) => (
              <tr key={usr.id}>
                <td>#{usr.id}</td>
                <td>{usr.nombre} {usr.apellido}</td>
                <td>{usr.email}</td>
                <td>{etiquetaRol(usr.nombreRol)}</td>
                <td className="table-acciones">
                  <Button variant="danger" onClick={() => onDeleteUser(usr)}>Eliminar</Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
    </section>
  );
}
