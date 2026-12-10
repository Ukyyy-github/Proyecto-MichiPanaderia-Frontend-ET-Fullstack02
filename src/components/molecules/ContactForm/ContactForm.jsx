import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Campo } from '../../atoms/Campo/Campo';
import { reglas } from '../../../services/reglas';

const VACIO = { nombre: '', email: '', mensaje: '' };

export function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ mode: 'onTouched', defaultValues: VACIO });
  const [enviado, setEnviado] = useState('');

  const enviar = ({ nombre }) => {
    setEnviado(`¡Gracias por contactarnos, ${nombre.trim()}! Te responderemos pronto. 🐾`);
    reset();
  };

  return (
    <div className="forma-contacto">
      {enviado && <div className="alert alert-success" role="status">{enviado}</div>}
      <form id="form-contacto" onSubmit={handleSubmit(enviar)} noValidate>
        <Campo id="nombre" label="Nombre" registro={register('nombre', reglas.nombre)} error={errors.nombre} autoComplete="name" placeholder="Escribe tu nombre" />
        <Campo id="email" label="Email" registro={register('email', reglas.email)} error={errors.email} type="email" autoComplete="email" placeholder="nombre@dominio.cl" />
        <Campo id="mensaje" label="Mensaje" registro={register('mensaje', { validate: (v) => v.trim().length >= 10 || 'Escribe al menos 10 caracteres.', maxLength: { value: 500, message: 'Máximo 500 caracteres.' } })} error={errors.mensaje} as="textarea" rows={4} maxLength={500} ayuda="Entre 10 y 500 caracteres." />
        <button type="submit">Enviar Mensaje</button>
      </form>
    </div>
  );
}
