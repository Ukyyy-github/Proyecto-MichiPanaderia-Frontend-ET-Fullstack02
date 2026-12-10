import { ContactForm } from '../components/molecules/ContactForm/ContactForm';

export function Contactos() {
  return (
    <main className="contacto">
      <div className="body-contacto">
        <div className="contacto-encabezado">
          <span className="pill-etiqueta">🐾 Atención al Cliente</span>
          <h2 className="titulo-contacto">Contacto</h2>
          <p className="bajada-contacto">
            ¿Necesitas ayuda con un pedido online o tienes alguna consulta? Escríbenos o llámanos por cualquiera de nuestros canales.
          </p>
        </div>

        <div className="grid-contacto">
          <div className="texto-contacto">
            <div className="contacto-tarjeta">
              <div className="contacto-icono icono-celeste">💬</div>
              <div>
                <h3>Pedidos Tienda Online (WhatsApp)</h3>
                <p className="contacto-destacado">+56 9 4261 xxxx</p>
                <span className="contacto-horario">Lunes a domingo, entre 08:00 y 19:30 hrs.</span>
              </div>
            </div>

            <div className="contacto-tarjeta">
              <div className="contacto-icono icono-salmon">📞</div>
              <div>
                <h3>Call Center</h3>
                <p className="contacto-destacado">+56 2 2871 xxxx</p>
                <span className="contacto-horario">Para consultas generales y soporte telefónico.</span>
              </div>
            </div>

            <div className="contacto-tarjeta">
              <div className="contacto-icono icono-beige">✉️</div>
              <div>
                <h3>Atención por Correo</h3>
                <p className="contacto-destacado">Formulario de contacto</p>
                <span className="contacto-horario">Respuesta en días hábiles de 07:30 a 20:00 hrs.</span>
              </div>
            </div>
          </div>

          <div className="contacto-form-card">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}