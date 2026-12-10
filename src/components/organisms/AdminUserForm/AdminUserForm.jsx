import { useState } from 'react';
import { Button } from '../../atoms/Button/Button';
import { etiquetaRol } from '../../../services/roles';

const VACIO = { nombre: '', apellido: '', email: '', password: '', telefono: '', direccion: '', idRol: '' };

export function AdminUserForm({ roles, onAddUser }) {
  const [f, setF] = useState(VACIO);

  const cambiar = (e) => setF({ ...f, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onAddUser({
      nombre: f.nombre.trim(),
      apellido: f.apellido.trim(),
      email: f.email.trim().toLowerCase(),
      password: f.password,
      telefono: f.telefono.trim() || null,
      direccion: f.direccion.trim() || null,
      rol: { id: Number(f.idRol) }
    });
    if (ok) setF(VACIO);
  };

  return (
    <section id="nuevo-usuario" className="admin-cartas">
      <h2>Nuevo Usuario</h2>
      <form onSubmit={handleSubmit} className="admin-forma">
        <div className="forma-grupo">
          <label htmlFor="nombre-usuario">Nombre:</label>
          <input id="nombre-usuario" name="nombre" type="text" value={f.nombre} onChange={cambiar} required />
        </div>
        <div className="forma-grupo">
          <label htmlFor="apellido-usuario">Apellido:</label>
          <input id="apellido-usuario" name="apellido" type="text" value={f.apellido} onChange={cambiar} required />
        </div>
        <div className="forma-grupo">
          <label htmlFor="email-usuario">Correo Electrónico:</label>
          <input id="email-usuario" name="email" type="email" placeholder="correo@ejemplo.com"
            value={f.email} onChange={cambiar} required />
        </div>
        <div className="forma-grupo">
          <label htmlFor="password-usuario">Contraseña (mínimo 6):</label>
          <input id="password-usuario" name="password" type="password" minLength={6}
            value={f.password} onChange={cambiar} required />
        </div>
        <div className="forma-grupo">
          <label htmlFor="telefono-usuario">Teléfono (opcional):</label>
          <input id="telefono-usuario" name="telefono" type="text" value={f.telefono} onChange={cambiar} />
        </div>
        <div className="forma-grupo">
          <label htmlFor="rol-usuario">Rol de Usuario:</label>
          <select id="rol-usuario" name="idRol" value={f.idRol} onChange={cambiar} required>
            <option value="">Selecciona un rol</option>
            {roles.map((r) => (
              <option key={r.id} value={r.id}>{etiquetaRol(r.nombre)}</option>
            ))}
          </select>
        </div>
        <div className="acciones-forma">
          <Button type="submit">Guardar Usuario</Button>
        </div>
      </form>
    </section>
  );
}
