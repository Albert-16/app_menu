import { describe, expect, it } from 'vitest';
import { alternarHecha, alternarMarcado, crearAlmacen, leerHechas, leerMarcados, reiniciarMarcados } from './storage';

function fakeStorage() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m };
}

describe('almacen', () => {
  it('persiste y lee JSON', () => {
    const s = fakeStorage();
    const a = crearAlmacen(s);
    a.escribir('x', { n: 1 });
    expect(crearAlmacen(s).leer('x', null)).toEqual({ n: 1 });
  });
  it('devuelve el valor por defecto con datos corruptos', () => {
    const s = fakeStorage();
    s.setItem('menu:v1:x', '{no-json');
    expect(crearAlmacen(s).leer('x', [1])).toEqual([1]);
  });
  it('funciona en memoria sin localStorage', () => {
    const a = crearAlmacen(null);
    a.escribir('k', 5);
    expect(a.leer('k', 0)).toBe(5);
  });
  it('si el almacenamiento falla al escribir, no lanza', () => {
    const a = crearAlmacen({ getItem: () => null, setItem: () => { throw new Error('cuota'); } });
    expect(() => a.escribir('k', 1)).not.toThrow();
  });
});

describe('estado de comidas y compras', () => {
  it('alterna comida hecha por fecha', () => {
    const a = crearAlmacen(null);
    expect(alternarHecha(a, '2026-12-17', 'jue-cena')).toEqual(['jue-cena']);
    expect(leerHechas(a, '2026-12-18')).toEqual([]);
    expect(alternarHecha(a, '2026-12-17', 'jue-cena')).toEqual([]);
  });
  it('marcados separados por semana y periodo, y se reinician', () => {
    const a = crearAlmacen(null);
    alternarMarcado(a, '2026-W51', 'semanal', 'huevo|unidad');
    expect(leerMarcados(a, '2026-W51', 'semanal')).toEqual(['huevo|unidad']);
    expect(leerMarcados(a, '2026-W51', 'mensual')).toEqual([]);
    expect(leerMarcados(a, '2026-W52', 'semanal')).toEqual([]);
    reiniciarMarcados(a, '2026-W51', 'semanal');
    expect(leerMarcados(a, '2026-W51', 'semanal')).toEqual([]);
  });
});
