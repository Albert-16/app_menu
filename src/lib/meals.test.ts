import { describe, expect, it } from 'vitest';
import { aMinutos, tipoActual } from './meals';
import type { Tipo } from '../types';

const H: Record<Tipo, string> = { desayuno: '07:00', almuerzo: '12:30', merienda: '16:00', cena: '19:00' };
const a = (h: number, m = 0) => tipoActual(new Date(2026, 11, 17, h, m), H);

describe('tipoActual', () => {
  it('antes de las 7 es el desayuno', () => {
    expect(a(5)).toBe('desayuno');
    expect(a(6, 59)).toBe('desayuno');
  });
  it('cambia exactamente a la hora sugerida', () => {
    expect(a(7)).toBe('desayuno');
    expect(a(12, 29)).toBe('desayuno');
    expect(a(12, 30)).toBe('almuerzo');
    expect(a(15, 59)).toBe('almuerzo');
    expect(a(16)).toBe('merienda');
    expect(a(18, 59)).toBe('merienda');
    expect(a(19)).toBe('cena');
  });
  it('después de la cena se queda en cena', () => {
    expect(a(23, 59)).toBe('cena');
  });
  it('aMinutos', () => {
    expect(aMinutos('12:30')).toBe(750);
  });
});
