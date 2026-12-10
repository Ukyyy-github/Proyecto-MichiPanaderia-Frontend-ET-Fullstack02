import { useEffect, useState } from 'react';
import { AdminLayout } from '../components/templates/AdminLayout/AdminLayout';
import { AdminProductTable } from '../components/organisms/AdminProductTable/AdminProductTable';
import { AdminProductForm } from '../components/organisms/AdminProductForm/AdminProductForm';
import { AdminUserTable } from '../components/organisms/AdminUserTable/AdminUserTable';
import { AdminUserForm } from '../components/organisms/AdminUserForm/AdminUserForm';
import { OrdenesPanel } from '../components/organisms/OrdenesPanel/OrdenesPanel';
import { useAuth } from '../context/AuthContext';
import {
  obtenerProductos, obtenerCategorias, obtenerUsuarios, obtenerRoles,
  crearProducto, actualizarProducto, eliminarProducto,
  crearUsuario, eliminarUsuario
} from '../services/api';

export function Admin() {
  const { usuario } = useAuth();
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [roles, setRoles] = useState([]);
  const [productoEditando, setProductoEditando] = useState(null);
  const [aviso, setAviso] = useState(null); // { tipo: 'ok' | 'error', texto }

  // Carga inicial: todo viene del backend (Neon), con el JWT del administrador
  useEffect(() => {
    Promise.all([obtenerProductos(), obtenerCategorias(), obtenerUsuarios(), obtenerRoles()])
      .then(([p, c, u, r]) => {
        setProductos(p);
        setCategorias(c);
        setUsuarios(u);
        setRoles(r);
      })
      .catch((e) => setAviso({ tipo: 'error', texto: e.message }));
  }, []);

  // Ejecuta una operación del API y muestra el resultado
  const ejecutar = async (accion, mensajeOk) => {
    try {
      const respuesta = await accion();
      setAviso({ tipo: 'ok', texto: typeof respuesta === 'string' && respuesta ? respuesta : mensajeOk });
      return true;
    } catch (e) {
      setAviso({ tipo: 'error', texto: e.message });
      return false;
    }
  };

  const handleSaveProduct = async (datos) => {
    const ok = productoEditando
      ? await ejecutar(() => actualizarProducto(productoEditando.id, datos), 'Producto actualizado.')
      : await ejecutar(() => crearProducto(datos), '¡Producto agregado con éxito!');
    if (ok) {
      setProductoEditando(null);
      setProductos(await obtenerProductos());
    }
    return ok;
  };

  const handleDeleteProduct = async (producto) => {
    if (!window.confirm(`¿Eliminar "${producto.nombre}"?`)) return;
    if (await ejecutar(() => eliminarProducto(producto.id), 'Producto eliminado.')) {
      setProductos(await obtenerProductos());
    }
  };

  const handleAddUser = async (datos) => {
    const ok = await ejecutar(() => crearUsuario(datos), '¡Usuario agregado con éxito! 🐾');
    if (ok) setUsuarios(await obtenerUsuarios());
    return ok;
  };

  const handleDeleteUser = async (usr) => {
    if (usr.email === usuario.email) {
      setAviso({ tipo: 'error', texto: 'No puedes eliminar tu propio usuario.' });
      return;
    }
    if (!window.confirm(`¿Eliminar al usuario ${usr.email}?`)) return;
    if (await ejecutar(() => eliminarUsuario(usr.id), 'Usuario eliminado.')) {
      setUsuarios(await obtenerUsuarios());
    }
  };

  return (
    <AdminLayout>
      {aviso && (
        <div
          className={aviso.tipo === 'error' ? 'mensaje-error' : ''}
          role="alert"
          style={aviso.tipo === 'ok' ? { background: '#e6f4ea', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem' } : undefined}
        >
          {aviso.texto}{' '}
          <button type="button" onClick={() => setAviso(null)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}>✕</button>
        </div>
      )}

      <section id="dashboard" className="admin-cartas">
        <h2>Bienvenido al Panel Administrador</h2>
        <p>Desde aquí puedes gestionar el inventario, los usuarios y revisar las órdenes de la tienda.</p>

        <div className="dashboard-estadisticas">
          <div className="caja-estadistica">
            <h4>Total Productos</h4>
            <span className="numero-estadistica">{productos.length}</span>
          </div>
          <div className="caja-estadistica">
            <h4>Usuarios Registrados</h4>
            <span className="numero-estadistica">{usuarios.length}</span>
          </div>
        </div>
      </section>

      <AdminProductTable productos={productos} onEdit={setProductoEditando} onDelete={handleDeleteProduct} />

      <AdminProductForm
        productoEditando={productoEditando}
        categorias={categorias}
        onSave={handleSaveProduct}
        onCancel={() => setProductoEditando(null)}
      />

      <AdminUserTable usuarios={usuarios} onDeleteUser={handleDeleteUser} />
      <AdminUserForm roles={roles} onAddUser={handleAddUser} />

      <OrdenesPanel />
    </AdminLayout>
  );
}
