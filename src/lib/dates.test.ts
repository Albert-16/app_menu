import { describe, expect, it } from 'vitest';
import { diaDeId, diaIndice, fechaClave, fechasSemana, semanaIso } from './dates';

describe('fechas', () => {
  it('diaIndice: lunes=0, domingo=6', () => {
    expect(diaIndice(new Date(2026, 11, 14))).toBe(0); // lunes
    expect(diaIndice(new Date(2026, 11, 16))).toBe(2); // miércoles
    expect(diaIndice(new Date(2026, 11, 20))).toBe(6); // domingo
  });
  it('fechasSemana devuelve lun..dom de la semana', () => {
    const s = fechasSemana(new Date(2026, 11, 17));
    expect(s.map(fechaClave)).toEqual([
      '2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20',
    ]);
    expect(fechasSemana(new Date(2026, 11, 20))[0].getDate()).toBe(14); // domingo pertenece a la semana anterior
  });
  it('fechasSemana cruza el fin de mes', () => {
    expect(fechasSemana(new Date(2026, 11, 31)).map(fechaClave)).toContain('2027-01-03');
  });
  it('semanaIso', () => {
    expect(semanaIso(new Date(2026, 11, 17))).toBe('2026-W51');
    expect(semanaIso(new Date(2021, 0, 3))).toBe('2020-W53');
    expect(semanaIso(new Date(2026, 11, 31))).toBe('2026-W53');
    expect(semanaIso(new Date(2027, 0, 1))).toBe('2026-W53');
    expect(semanaIso(new Date(2024, 11, 30))).toBe('2025-W01');
  });
  it('diaDeId', () => {
    expect(diaDeId('mie-almuerzo')).toBe(2);
    expect(diaDeId('sab-cena')).toBe(5);
  });
});
