/** Utilidades de fechas. Semana lunes..domingo, todo en hora local del dispositivo. */

export const DIAS_LARGOS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
export const DIAS_CORTOS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
/** Prefijo de los ids de comida (lun-almuerzo) por índice de día. */
export const PREFIJOS_DIA = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'];

/** Índice de día con lunes = 0 ... domingo = 6. */
export function diaIndice(d: Date): number {
  return (d.getDay() + 6) % 7;
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/** Clave local AAAA-MM-DD. */
export function fechaClave(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

/** Las 7 fechas (lun..dom) de la semana que contiene a `d`. */
export function fechasSemana(d: Date): Date[] {
  const lunes = new Date(d.getFullYear(), d.getMonth(), d.getDate() - diaIndice(d));
  return Array.from({ length: 7 }, (_, i) => new Date(lunes.getFullYear(), lunes.getMonth(), lunes.getDate() + i));
}

/** Semana ISO 8601 como "AAAA-Www". */
export function semanaIso(d: Date): string {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dia = t.getUTCDay() || 7; // lun=1..dom=7
  t.setUTCDate(t.getUTCDate() + 4 - dia); // jueves de esa semana
  const inicioAnio = Date.UTC(t.getUTCFullYear(), 0, 1);
  const semana = Math.ceil(((t.getTime() - inicioAnio) / 86400000 + 1) / 7);
  return `${t.getUTCFullYear()}-W${pad2(semana)}`;
}

/** Índice de día (0..6) a partir del prefijo de un id de comida. */
export function diaDeId(id: string): number {
  return PREFIJOS_DIA.indexOf(id.split('-')[0]);
}
