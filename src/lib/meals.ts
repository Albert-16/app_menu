import type { Comida, Dia, Plan, Tipo } from '../types';
import { diaIndice } from './dates';

export const ORDEN_TIPOS: Tipo[] = ['desayuno', 'almuerzo', 'merienda', 'cena'];

export const ETIQUETA_TIPO: Record<Tipo, string> = {
  desayuno: 'Desayuno',
  almuerzo: 'Almuerzo',
  merienda: 'Merienda',
  cena: 'Cena',
};

/** "12:30" -> minutos desde medianoche. */
export function aMinutos(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + (m || 0);
}

/**
 * Comida actual: la última cuyo horario ya pasó; antes de la primera, la primera.
 * Después de la cena se queda en la cena.
 */
export function tipoActual(ahora: Date, horarios: Record<Tipo, string>): Tipo {
  const min = ahora.getHours() * 60 + ahora.getMinutes();
  let actual: Tipo = ORDEN_TIPOS[0];
  for (const t of ORDEN_TIPOS) {
    if (aMinutos(horarios[t]) <= min) actual = t;
  }
  return actual;
}

/** Plan del día (null el domingo, que es libre). */
export function diaDelPlan(plan: Plan, fecha: Date): Dia | null {
  const i = diaIndice(fecha);
  return i === 6 ? null : (plan.dias[i] ?? null);
}

export function buscarComida(plan: Plan, id: string): Comida | undefined {
  for (const d of plan.dias) {
    const c = d.comidas.find((x) => x.id === id);
    if (c) return c;
  }
  return undefined;
}

/** Comidas de un día ordenadas por tipo. */
export function comidasOrdenadas(dia: Dia): Comida[] {
  return [...dia.comidas].sort((a, b) => ORDEN_TIPOS.indexOf(a.tipo) - ORDEN_TIPOS.indexOf(b.tipo));
}
