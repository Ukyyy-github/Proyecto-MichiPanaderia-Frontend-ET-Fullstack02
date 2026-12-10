// Persistencia de la sesión en el navegador (sobrevive a recargas de página).
// Se guarda: accessToken, refreshToken y datos básicos del usuario.
const KEY = 'michi_session';

export const getSession = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
};

export const saveSession = (sesion) =>
  localStorage.setItem(KEY, JSON.stringify(sesion));

export const clearSession = () => localStorage.removeItem(KEY);

// Lee el payload de un JWT (solo para saber cuándo expira; la validez real la decide el backend).
export function decodeJwt(token) {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

export const isExpired = (token, margenSegundos = 10) => {
  const datos = decodeJwt(token);
  if (!datos?.exp) return true;
  return datos.exp * 1000 - margenSegundos * 1000 <= Date.now();
};
