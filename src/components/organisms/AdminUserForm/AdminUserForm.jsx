import { useForm } from 'react-hook-form';
import { Campo } from '../../atoms/Campo/Campo';
import { reglas } from '../../../services/reglas';
import { Button } from '../../atoms/Button/Button';
import { etiquetaRol } from '../../../services/roles';

const VACIO = { nombre: '', apellido: '', email: '', password: '', telefono: '', direccion: '', idRol: '' };

export function AdminUserForm({ roles, onAddUser }) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ mode: 'onTouched', defaultValues: VACIO });

  const enviar = async (f) => {
    const ok = await onAddUser({
      nombre: f.nombre.trim(),
      apellido: f.apellido.trim(),
      email: f.email.trim().toLowerCase(),
      password: f.password,
      telefono: f.telefono.trim() || null,
      direccion: f.direccion.trim() || null,
      rol: { id: Number(f.idRol) }
    });
    if (ok) reset();
  };

  return (
    <section id="nuevo-usuario" className="admin-cartas">
      <h2>Nuevo Usuario</h2>
      <form onSubmit={handleSubmit(enviar)} noValidate className="admin-forma">
        <Campo id="nombre-usuario" label="Nombre:" registro={register('nombre', reglas.nombre)} error={errors.nombre} />
        <Campo id="apellido-usuario" label="Apellido:" registro={register('apellido', reglas.nombre)} error={errors.apellido} />
        <Campo id="email-usuario" label="Correo Electrónico:" registro={register('email', reglas.email)} error={errors.email} type="email" autoComplete="off" />
        <Campo id="password-usuario" label="Contraseña:" registro={register('password', reglas.password)} error={errors.password} type="password" autoComplete="new-password" ayuda="Mínimo 6 caracteres." />
        <Campo id="telefono-usuario" label="Teléfono (opcional):" registro={register('telefono', reglas.telefono)} error={errors.telefono} type="tel" />
        <Campo id="rol-usuario" as="select" label="Rol de Usuario:" error={errors.idRol}
          registro={register('idRol', { required: 'Selecciona un rol.' })}>
          <option value="">Selecciona un rol</option>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>{etiquetaRol(r.nombre)}</option>
          ))}
        </Campo>
        <div className="acciones-forma">
          <Button type="submit" disabled={isSubmitting}>Guardar Usuario</Button>
        </div>
      </form>
    </section>
  );
}
