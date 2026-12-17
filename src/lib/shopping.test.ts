import { describe, expect, it } from 'vitest';
import plan from '../data/plan.json';
import type { Plan } from '../types';
import { agregarCompras, formatearCantidad, formatearNumero } from './shopping';

const p = plan as unknown as Plan;

describe('formatearCantidad', () => {
  it('usa fracciones', () => {
    expect(formatearCantidad(0.5, 'taza')).toBe('½ tz');
    expect(formatearCantidad(0.25, 'unidad')).toBe('¼');
    expect(formatearCantidad(0.75, 'taza')).toBe('¾ tz');
    expect(formatearCantidad(1.5, 'taza')).toBe('1½ tz');
    expect(formatearCantidad(2.25, 'unidad')).toBe('2¼');
  });
  it('abrevia unidades y omite "unidad"', () => {
    expect(formatearCantidad(840, 'g')).toBe('840 g');
    expect(formatearCantidad(15, 'unidad')).toBe('15');
    expect(formatearCantidad(3, 'cda')).toBe('3 cda');
    expect(formatearCantidad(2, 'cdta')).toBe('2 cdta');
    expect(formatearCantidad(6, 'oz')).toBe('6 oz');
  });
  it('pluraliza unidades largas', () => {
    expect(formatearCantidad(1, 'manojo')).toBe('1 manojo');
    expect(formatearCantidad(3, 'manojo')).toBe('3 manojos');
  });
  it('números raros: un decimal', () => {
    expect(formatearNumero(2.3)).toBe('2.3');
  });
});

describe('agregarCompras', () => {
  const mini: Plan = {
    ...p,
    dias: [
      {
        dia: 'lunes',
        comidas: [
          {
            id: 'lun-desayuno', tipo: 'desayuno', nombre: 'a', porciones: [], preparacion_sugerida: [],
            ingredientes: [
              { nombre: 'Tomate', cantidad: 2, unidad: 'unidad', categoria: 'verduras' },
              { nombre: 'Lechuga', cantidad: 0.5, unidad: 'taza', categoria: 'verduras' },
            ],
          },
          {
            id: 'lun-cena', tipo: 'cena', nombre: 'b', porciones: [], preparacion_sugerida: [],
            ingredientes: [
              { nombre: 'tomate', cantidad: 1, unidad: 'unidad', categoria: 'verduras' },
              { nombre: 'Lechuga', cantidad: 1, unidad: 'unidad', categoria: 'verduras' },
              { nombre: 'Pollo', cantidad: 120, unidad: 'g', categoria: 'proteinas' },
            ],
          },
        ],
      },
    ],
  };
  it('suma mismo nombre+unidad y separa distinta unidad', () => {
    const g = agregarCompras(mini);
    const verduras = g.find((x) => x.id === 'verduras')!;
    expect(verduras.items.find((i) => i.nombre.toLowerCase() === 'tomate')!.cantidad).toBe(3);
    expect(verduras.items.filter((i) => i.nombre === 'Lechuga')).toHaveLength(2);
  });
  it('ordena categorías según el diseño', () => {
    expect(agregarCompras(mini).map((g) => g.id)).toEqual(['proteinas', 'verduras']);
  });
  it('mensual = semanal x4', () => {
    const s = agregarCompras(mini, 1).flatMap((g) => g.items);
    const m = agregarCompras(mini, 4).flatMap((g) => g.items);
    s.forEach((it, i) => expect(m[i].cantidad).toBe(it.cantidad * 4));
  });
  it('el plan real agrupa en las 6 categorías y no repite claves', () => {
    const g = agregarCompras(p);
    expect(g.map((x) => x.titulo)).toEqual([
      'Proteínas', 'Lácteos', 'Verduras', 'Frutas', 'Cereales y granos', 'Despensa',
    ]);
    const claves = g.flatMap((x) => x.items.map((i) => i.clave));
    expect(new Set(claves).size).toBe(claves.length);
  });
});
