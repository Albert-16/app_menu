export type Ruta =
  | { nombre: 'hoy' }
  | { nombre: 'semana' }
  | { nombre: 'compras' }
  | { nombre: 'comida'; id: string };

/** Interpreta un hash como "#/comida/mie-almuerzo". Lo desconocido cae en Hoy. */
export function parsearHash(hash: string): Ruta {
  const limpio = hash.replace(/^#\/?/, '').split('?')[0].replace(/\/+$/, '');
  const [a, b] = limpio.split('/');
  if (a === 'semana') return { nombre: 'semana' };
  if (a === 'compras') return { nombre: 'compras' };
  if (a === 'comida' && b) return { nombre: 'comida', id: decodeURIComponent(b) };
  return { nombre: 'hoy' };
}

export const rutaComida = (id: string) => `#/comida/${encodeURIComponent(id)}`;
