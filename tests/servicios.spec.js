import { ROLES, etiquetaRol, rutaInicio } from '../src/services/roles';
import { saveSession, getSession, clearSession, isExpired } from '../src/services/session';
import { reglas } from '../src/services/reglas';

const token = (exp) => `x.${btoa(JSON.stringify({ exp }))}.y`;

describe('Roles', () => {
  it('traduce el nombre del rol', () => {
    expect(etiquetaRol(ROLES.ADMIN)).toBe('Administrador');
  });
  it('define la página de inicio según el rol', () => {
    expect(rutaInicio(ROLES.ADMIN)).toBe('/admin');
    expect(rutaInicio(ROLES.VENDEDOR)).toBe('/vendedor');
    expect(rutaInicio(ROLES.CLIENTE)).toBe('/');
  });
});

describe('Sesión', () => {
  it('guarda, lee y borra la sesión', () => {
    saveSession({ accessToken: 'abc' });
    expect(getSession().accessToken).toBe('abc');
    clearSession();
    expect(getSession()).toBeNull();
  });
  it('detecta tokens vencidos o inválidos', () => {
    const ahora = Math.floor(Date.now() / 1000);
    expect(isExpired(token(ahora - 60))).toBeTrue();
    expect(isExpired(token(ahora + 3600))).toBeFalse();
    expect(isExpired('basura')).toBeTrue();
  });
});

describe('Reglas de validación', () => {
  it('valida correo y teléfono', () => {
    expect(reglas.email.pattern.value.test('ana@michi.cl')).toBeTrue();
    expect(reglas.email.pattern.value.test('ana@michi')).toBeFalse();
    expect(reglas.telefono.pattern.value.test('+56 9 1234 5678')).toBeTrue();
    expect(reglas.telefono.pattern.value.test('abc')).toBeFalse();
  });
});
