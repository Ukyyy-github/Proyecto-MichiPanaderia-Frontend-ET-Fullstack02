import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LoginForm } from '../src/components/molecules/LoginForm/LoginForm';
import { ContactForm } from '../src/components/molecules/ContactForm/ContactForm';
import { Button } from '../src/components/atoms/Button/Button';

const escribir = (etiqueta, value) =>
  fireEvent.change(screen.getByLabelText(etiqueta), { target: { value } });
const pulsar = (nombre) => fireEvent.click(screen.getByRole('button', { name: nombre }));

describe('LoginForm', () => {
  it('muestra errores y no envía si está vacío', async () => {
    const onLogin = jasmine.createSpy('onLogin');
    render(<LoginForm onLogin={onLogin} />);
    pulsar('Ingresar');
    expect(await screen.findByText('Ingresa tu contraseña.')).toBeTruthy();
    expect(onLogin).not.toHaveBeenCalled();
  });
  it('envía los datos válidos', async () => {
    const onLogin = jasmine.createSpy('onLogin');
    render(<LoginForm onLogin={onLogin} />);
    escribir('Correo electrónico:', 'ana@michi.cl');
    escribir('Contraseña:', 'secreta1');
    pulsar('Ingresar');
    // waitFor reintenta solo si se lanza un error (expect de Jasmine no lo hace)
    await waitFor(() => { if (!onLogin.calls.any()) throw new Error('aún no se envía'); });
    expect(onLogin).toHaveBeenCalledWith({ username: 'ana@michi.cl', password: 'secreta1' });
  });
});

describe('ContactForm', () => {
  it('rechaza un mensaje muy corto', async () => {
    render(<ContactForm />);
    escribir('Mensaje', 'hola');
    pulsar('Enviar Mensaje');
    expect(await screen.findByText('Escribe al menos 10 caracteres.')).toBeTruthy();
  });
  it('agradece y limpia el formulario', async () => {
    render(<ContactForm />);
    escribir('Nombre', 'Ana');
    escribir('Email', 'ana@michi.cl');
    escribir('Mensaje', 'Quiero hacer un pedido');
    pulsar('Enviar Mensaje');
    expect(await screen.findByRole('status')).toBeTruthy();
    expect(screen.getByLabelText('Nombre').value).toBe('');
  });
});

describe('Button', () => {
  it('ejecuta onClick y respeta disabled', () => {
    const onClick = jasmine.createSpy('onClick');
    const { rerender } = render(<Button onClick={onClick}>Guardar</Button>);
    pulsar('Guardar');
    rerender(<Button onClick={onClick} disabled>Guardar</Button>);
    pulsar('Guardar');
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
