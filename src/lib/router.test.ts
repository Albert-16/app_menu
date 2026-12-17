import { describe, expect, it } from 'vitest';
import { parsearHash, rutaComida } from './router';

describe('parsearHash', () => {
  it('rutas principales', () => {
    expect(parsearHash('')).toEqual({ nombre: 'hoy' });
    expect(parsearHash('#/')).toEqual({ nombre: 'hoy' });
    expect(parsearHash('#/semana')).toEqual({ nombre: 'semana' });
    expect(parsearHash('#/compras')).toEqual({ nombre: 'compras' });
  });
  it('detalle de comida', () => {
    expect(parsearHash('#/comida/mie-almuerzo')).toEqual({ nombre: 'comida', id: 'mie-almuerzo' });
    expect(parsearHash(rutaComida('jue-cena'))).toEqual({ nombre: 'comida', id: 'jue-cena' });
  });
  it('desconocidas caen en Hoy', () => {
    expect(parsearHash('#/nada')).toEqual({ nombre: 'hoy' });
    expect(parsearHash('#/comida')).toEqual({ nombre: 'hoy' });
  });
});
