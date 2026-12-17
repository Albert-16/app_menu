import type { Categoria, Plan } from '../types';

export const CATEGORIAS: { id: Categoria; titulo: string }[] = [
  { id: 'proteinas', titulo: 'Proteínas' },
  { id: 'lacteos', titulo: 'Lácteos' },
  { id: 'verduras', titulo: 'Verduras' },
  { id: 'frutas', titulo: 'Frutas' },
  { id: 'cereales', titulo: 'Cereales y granos' },
  { id: 'despensa', titulo: 'Despensa' },
];

export interface ItemCompra {
  clave: string;
  nombre: string;
  unidad: string;
  cantidad: number;
}

export interface GrupoCompra {
  id: Categoria;
  titulo: string;
  items: ItemCompra[];
}

export type Periodo = 'semanal' | 'mensual';

export const MULTIPLICADOR: Record<Periodo, number> = { semanal: 1, mensual: 4 };

/** Suma ingredientes de lunes a sábado agrupando por categoría y por nombre+unidad. */
export function agregarCompras(plan: Plan, multiplicador = 1): GrupoCompra[] {
  const mapa = new Map<Categoria, Map<string, ItemCompra>>();
  for (const dia of plan.dias) {
    for (const comida of dia.comidas) {
      for (const ing of comida.ingredientes) {
        const clave = `${ing.nombre.trim().toLowerCase()}|${ing.unidad}`;
        const grupo = mapa.get(ing.categoria) ?? new Map<string, ItemCompra>();
        const previo = grupo.get(clave);
        if (previo) previo.cantidad += ing.cantidad * multiplicador;
        else
          grupo.set(clave, {
            clave,
            nombre: ing.nombre.trim(),
            unidad: ing.unidad,
            cantidad: ing.cantidad * multiplicador,
          });
        mapa.set(ing.categoria, grupo);
      }
    }
  }
  return CATEGORIAS.flatMap(({ id, titulo }) => {
    const grupo = mapa.get(id);
    if (!grupo) return [];
    const items = [...grupo.values()].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    return [{ id, titulo, items }];
  });
}

const FRACCIONES: Record<number, string> = { 0.25: '¼', 0.5: '½', 0.75: '¾' };

/** 1.5 -> "1½", 0.25 -> "¼", 840 -> "840", 2.3 -> "2.3". */
export function formatearNumero(n: number): string {
  const entero = Math.floor(n + 1e-9);
  const resto = Math.round((n - entero) * 100) / 100;
  if (resto === 0) return String(entero);
  const frac = FRACCIONES[resto];
  if (frac) return entero === 0 ? frac : `${entero}${frac}`;
  return String(Math.round(n * 10) / 10);
}

const UNIDADES: Record<string, { uno: string; varios: string }> = {
  taza: { uno: 'tz', varios: 'tz' },
  cda: { uno: 'cda', varios: 'cda' },
  cdta: { uno: 'cdta', varios: 'cdta' },
  g: { uno: 'g', varios: 'g' },
  oz: { uno: 'oz', varios: 'oz' },
  unidad: { uno: '', varios: '' },
  manojo: { uno: 'manojo', varios: 'manojos' },
  rodaja: { uno: 'rodaja', varios: 'rodajas' },
  rebanada: { uno: 'rebanada', varios: 'rebanadas' },
  bolsita: { uno: 'bolsita', varios: 'bolsitas' },
  paquete: { uno: 'paquete', varios: 'paquetes' },
};

export function abreviarUnidad(unidad: string, cantidad: number): string {
  const u = UNIDADES[unidad];
  if (!u) return unidad;
  return cantidad > 1 ? u.varios : u.uno;
}

/** Cantidad legible: "½ tz", "1½ tz", "840 g", "15" (unidad sin etiqueta). */
export function formatearCantidad(cantidad: number, unidad: string): string {
  const u = abreviarUnidad(unidad, cantidad);
  return u ? `${formatearNumero(cantidad)} ${u}` : formatearNumero(cantidad);
}
