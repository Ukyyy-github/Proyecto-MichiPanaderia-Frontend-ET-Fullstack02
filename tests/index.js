import { cleanup } from '@testing-library/react';
import './servicios.spec.js';
import './formularios.spec.jsx';
import './carrito.spec.jsx';

afterEach(() => {
  cleanup();
  localStorage.clear();
});
