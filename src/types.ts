export type Tipo = 'desayuno' | 'almuerzo' | 'merienda' | 'cena';

export type Categoria = 'proteinas' | 'lacteos' | 'verduras' | 'frutas' | 'cereales' | 'despensa';

export interface Ingrediente {
  nombre: string;
  cantidad: number;
  unidad: string;
  categoria: Categoria;
}

export interface Comida {
  id: string;
  tipo: Tipo;
  nombre: string;
  porciones: string[];
  preparacion_sugerida: string[];
  ingredientes: Ingrediente[];
}

export interface Dia {
  dia: string;
  comidas: Comida[];
}

export interface OpcionFuera {
  nombre: string;
  porciones: string[];
}

export interface Plan {
  meta: { version: string; nota_preparaciones?: string; domingo?: string; [k: string]: unknown };
  horarios_sugeridos: Record<Tipo, string>;
  dias: Dia[];
  meriendas_alternativas: { dia: string; nombre: string; porciones: string[] }[];
  comidas_fuera_de_casa: OpcionFuera[];
  recetas_del_plan: unknown;
  frutas_bajo_indice_glucemico: { nombre: string; ig: number }[];
  recomendaciones: Record<string, unknown>;
}
