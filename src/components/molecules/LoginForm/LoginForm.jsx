import { useForm } from 'react-hook-form';
import { Campo } from '../../atoms/Campo/Campo';
import { reglas } from '../../../services/reglas';

export function LoginForm({ onLogin }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ mode: 'onTouched' });
  const enviar = ({ username, password }) => onLogin?.({ username: username.trim(), password });

  return (
    <section className="login-container">
      <div className="login-box">
        <h2>INICIAR SESIÓN</h2>
        <p>Ingresa tus datos para acceder a tu cuenta de Michi Panadería.</p>

        <form onSubmit={handleSubmit(enviar)} noValidate className="login-form">
        <Campo id="username" label="Correo electrónico:" registro={register('username', reglas.email)} error={errors.username} className="form-group" type="email" autoComplete="username" placeholder="ejemplo@michi.com" />
        <Campo id="password" label="Contraseña:" registro={register('password', { required: 'Ingresa tu contraseña.' })} error={errors.password} className="form-group" type="password" autoComplete="current-password" />
          <div className="form-actions">
            <button type="submit" className="btn-login">Ingresar</button>
            <a href="#" className="forgot-pass" onClick={(e) => e.preventDefault()}>
              ¿Olvidaste tu contraseña?
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}