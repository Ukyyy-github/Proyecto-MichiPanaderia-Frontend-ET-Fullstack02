import { pizzas } from './pizzasData';
import { empanadas } from './empanadasData';
import { cafes } from './cafesData';
import { panes } from './panesData';
import { pasteles } from './pastelesData';

export const productos = [
  panes.find(p => p.id === 'pan-dulcecitos'),

  pizzas.find(p => p.id === 'pizza-pepperoni'),

  empanadas.find(p => p.id === 'empanada-pino'),

  pasteles.find(p => p.id === 'pastel-limon'),

  cafes.find(p => p.id === 'cafe-michi')

].filter(Boolean);

export default productos;
