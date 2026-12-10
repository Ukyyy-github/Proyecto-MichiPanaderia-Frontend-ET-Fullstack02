import { useState } from 'react';

export function LoginForm({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLogin) {
      onLogin({ username, password });
    }
  };

  return (
    <section className="login-container">
      <div className="login-box">
        <h2>INICIAR SESIÓN</h2>
        <p>Ingresa tus datos para acceder a tu cuenta de Michi Panadería.</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Usuario o Correo Electrónico:</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="ejemplo@michi.com"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña:</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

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