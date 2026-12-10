// Nombres de rol tal como los guarda el backend (tabla roles) y viajan en el JWT.
export const ROLES = {
  ADMIN: 'ROLE_ADMIN',
  VENDEDOR: 'ROLE_VENDEDOR',
  CLIENTE: 'ROLE_CLIENTE'
};

export const etiquetaRol = (rol) =>
  ({
    ROLE_ADMIN: 'Administrador',
    ROLE_VENDEDOR: 'Vendedor',
    ROLE_CLIENTE: 'Cliente'
  }[rol] || rol);

// Página a la que va cada rol después de iniciar sesión.
export const rutaInicio = (rol) => {
  if (rol === ROLES.ADMIN) return '/admin';
  if (rol === ROLES.VENDEDOR) return '/vendedor';
  return '/';
};
