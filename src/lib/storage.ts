/**
 * Almacenamiento de estado del usuario. Hoy usa localStorage; todo pasa por la interfaz
 * `Almacen` para poder cambiarlo por sincronización en la nube sin tocar las pantallas.
 */
export interface Almacen {
  leer<T>(clave: string, porDefecto: T): T;
  escribir<T>(clave: string, valor: T): void;
}

const PREFIJO = 'menu:v1:';

export function crearAlmacen(backend?: Pick<Storage, 'getItem' | 'setItem'> | null): Almacen {
  const memoria = new Map<string, string>();
  const disco = backend ?? null;
  return {
    leer<T>(clave: string, porDefecto: T): T {
      try {
        const raw = disco ? disco.getItem(PREFIJO + clave) : (memoria.get(PREFIJO + clave) ?? null);
        return raw == null ? porDefecto : (JSON.parse(raw) as T);
      } catch {
        return porDefecto;
      }
    },
    escribir<T>(clave: string, valor: T): void {
      const raw = JSON.stringify(valor);
      try {
        if (disco) disco.setItem(PREFIJO + clave, raw);
        else memoria.set(PREFIJO + clave, raw);
      } catch {
        memoria.set(PREFIJO + clave, raw);
      }
    },
  };
}

function backendLocal(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

export const almacen: Almacen = crearAlmacen(backendLocal());

// Claves de cada dato de usuario.
export const claveComidas = (fecha: string) => `hechas:${fecha}`;
export const claveCompras = (semanaIso: string, periodo: string) => `compras:${semanaIso}:${periodo}`;

/** Ids de comidas marcadas como hechas en una fecha. */
export function leerHechas(a: Almacen, fecha: string): string[] {
  return a.leer<string[]>(claveComidas(fecha), []);
}

export function alternarHecha(a: Almacen, fecha: string, id: string): string[] {
  const actuales = leerHechas(a, fecha);
  const nuevas = actuales.includes(id) ? actuales.filter((x) => x !== id) : [...actuales, id];
  a.escribir(claveComidas(fecha), nuevas);
  return nuevas;
}

/** Claves de ítems de compra marcados para una semana y periodo. */
export function leerMarcados(a: Almacen, semana: string, periodo: string): string[] {
  return a.leer<string[]>(claveCompras(semana, periodo), []);
}

export function alternarMarcado(a: Almacen, semana: string, periodo: string, clave: string): string[] {
  const actuales = leerMarcados(a, semana, periodo);
  const nuevos = actuales.includes(clave) ? actuales.filter((x) => x !== clave) : [...actuales, clave];
  a.escribir(claveCompras(semana, periodo), nuevos);
  return nuevos;
}

export function reiniciarMarcados(a: Almacen, semana: string, periodo: string): void {
  a.escribir(claveCompras(semana, periodo), []);
}
