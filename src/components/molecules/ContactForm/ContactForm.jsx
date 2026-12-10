import { useState } from 'react';

export function ContactForm() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`¡Gracias por contactarnos, ${nombre}! Te responderemos pronto. 🐾`);
    setNombre('');
    setEmail('');
    setMensaje('');
  };

  return (
    <div className="forma-contacto">
      <form id="form-contacto" onSubmit={handleSubmit}>
        <div className="forma-grupo">
          <label htmlFor="nombre">Nombre</label>
          <div className="relativa">
            <input
              type="text"
              id="nombre"
              placeholder="Escribe tu nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="forma-grupo">
          <label htmlFor="email">Email</label>
          <div className="relativa">
            <input
              type="email"
              id="email"
              placeholder="Escribe tu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="forma-grupo">
          <label htmlFor="mensaje">Mensaje</label>
          <div className="relativa">
            <textarea
              id="mensaje"
              placeholder="Escribe tu mensaje aquí..."
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              required
            ></textarea>
          </div>
        </div>

        <button type="submit">Enviar Mensaje</button>
      </form>
    </div>
  );
}