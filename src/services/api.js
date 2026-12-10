import { getSession, saveSession, clearSession, isExpired } from './session';

const BASE = `${import.meta.env.VITE_API_URL ?? ''}/api/v1`;

const cerrarSesion = () => {
  clearSession();
  window.dispatchEvent(new Event('auth:logout'));
};

async function leerRespuesta(res) {
  const texto = await res.text();
  let datos = texto;
  try {
    datos = texto ? JSON.parse(texto) : null;
  } catch {
    /* respuesta de texto plano */
  }

  if (!res.ok) {
    let mensaje;
    if (res.status === 403) {
      mensaje = 'No tienes permisos para realizar esta acción.';
    } else if (typeof datos === 'string' && datos) {
      mensaje = datos;
    } else if (datos && typeof datos === 'object') {
      mensaje = datos.message || Object.values(datos).join('. ');
    }
    const error = new Error(mensaje || `Error HTTP ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return datos;
}

let renovando = null;
export function renovarSesion() {
  const sesion = getSession();
  if (!sesion?.refreshToken) return Promise.reject(new Error('Sin sesión'));
  if (!renovando) {
    renovando = fetch(`${BASE}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken: sesion.refreshToken })
    })
      .then(leerRespuesta)
      .then((d) => {
        saveSession({ ...sesion, accessToken: d.accessToken, refreshToken: d.refreshToken });
        return d.accessToken;
      })
      .finally(() => {
        renovando = null;
      });
  }
  return renovando;
}

async function request(ruta, { method = 'GET', body, auth = true } = {}) {
  const enviar = (token) =>
    fetch(`${BASE}${ruta}`, {
      method,
      headers: {
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: body !== undefined ? JSON.stringify(body) : undefined
    });

  const sesionExpirada = () => {
    cerrarSesion();
    return new Error('Tu sesión expiró. Inicia sesión nuevamente.');
  };

  let token = null;
  if (auth) {
    const sesion = getSession();
    token = sesion?.accessToken ?? null;
    if (token && isExpired(token)) {
      try {
        token = await renovarSesion();
      } catch {
        throw sesionExpirada();
      }
    }
  }

  let res = await enviar(token);

  if (res.status === 401 && auth && token) {
    try {
      token = await renovarSesion();
      res = await enviar(token);
    } catch {
      throw sesionExpirada();
    }
  }
  return leerRespuesta(res);
}

const lista = (d) => (Array.isArray(d) ? d : d?.value ?? []);

/* ---------- Autenticación ---------- */
export const login = (email, password) =>
  request('/auth/login', { method: 'POST', body: { email, password }, auth: false });

export const registrar = (datos) =>
  request('/auth/register', { method: 'POST', body: datos, auth: false });

/* ---------- Tienda (públicos) ---------- */
export const obtenerProductos = async () =>
  lista(await request('/productos', { auth: false })).map((p) => ({
    ...p,
    precio: Number(p.precio),
    img: p.imagenUrl
  }));

export const obtenerCategorias = async () =>
  lista(await request('/categorias', { auth: false }));

export const obtenerLocales = async () =>
  lista(await request('/locales', { auth: false }));

/* ---------- Productos (admin) ---------- */
export const crearProducto = (datos) => request('/productos', { method: 'POST', body: datos });
export const actualizarProducto = (id, datos) =>
  request(`/productos/${id}`, { method: 'PUT', body: datos });
export const eliminarProducto = (id) => request(`/productos/${id}`, { method: 'DELETE' });

/* ---------- Usuarios y roles (admin) ---------- */
export const obtenerUsuarios = async () => lista(await request('/usuarios'));
export const crearUsuario = (datos) => request('/usuarios', { method: 'POST', body: datos });
export const eliminarUsuario = (id) => request(`/usuarios/${id}`, { method: 'DELETE' });
export const obtenerRoles = async () => lista(await request('/roles'));

/* ---------- Órdenes (boletas) ---------- */
export const obtenerBoletas = async () => lista(await request('/boletas'));
export const obtenerDetallesBoleta = async (idBoleta) =>
  lista(await request(`/detalles-boleta/boleta/${idBoleta}`));
export const crearBoleta = (datos) => request('/boletas', { method: 'POST', body: datos });
export const crearDetalle = (datos) => request('/detalles-boleta', { method: 'POST', body: datos });
