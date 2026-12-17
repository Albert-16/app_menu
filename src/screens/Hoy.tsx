import { useState } from 'react';
import { PLAN } from '../data';
import { useAhora, useReducedMotion, foto } from '../hooks';
import { DIAS_LARGOS, diaIndice, fechaClave } from '../lib/dates';
import { ETIQUETA_TIPO, comidasOrdenadas, diaDelPlan, tipoActual } from '../lib/meals';
import { almacen, leerHechas } from '../lib/storage';
import { rutaComida } from '../lib/router';
import { BottomNav } from '../components/BottomNav';
import { DiaLibre } from '../components/DiaLibre';

export function Hoy() {
  const ahora = useAhora();
  const reducido = useReducedMotion();
  const [sel, setSel] = useState(false);
  const idx = diaIndice(ahora);
  const dia = diaDelPlan(PLAN, ahora);
  const hechas = leerHechas(almacen, fechaClave(ahora));
  const comidas = dia ? comidasOrdenadas(dia) : [];
  const tipo = tipoActual(ahora, PLAN.horarios_sugeridos);
  const actual = comidas.find((c) => c.tipo === tipo);
  const otras = comidas.filter((c) => c !== actual);
  const hechasHoy = comidas.filter((c) => hechas.includes(c.id)).length;

  return (
    <div className="app">
      <main className="pantalla">
        <header className="cabecera">
          <div>
            <p className="saludo">Bienvenida, Andrea</p>
            <p className="eyebrow">{dia ? `${DIAS_LARGOS[idx]} · Día ${idx + 1}` : 'Domingo · Día libre'}</p>
            <h1 className="display titulo">Menú del día</h1>
          </div>
          {dia && (
            <div className="contador" aria-label={`${hechasHoy} de ${comidas.length} comidas hechas`}>
              <p className="num">
                {hechasHoy}/{comidas.length}
              </p>
              <p>comidas hechas</p>
            </div>
          )}
        </header>
        <div className="filete" />

        {!dia && <DiaLibre etiqueta="Domingo" titulo="Domingo libre" />}

        {actual && (
          <div className="hero-wrap">
            <a
              href={rutaComida(actual.id)}
              className="carta hero"
              data-sel={sel}
              aria-label={`${ETIQUETA_TIPO[actual.tipo]}: ${actual.nombre}. ${sel || reducido ? 'Abrir receta' : 'Toca de nuevo para abrir la receta'}`}
              onClick={(e) => {
                if (!sel && !reducido) {
                  e.preventDefault();
                  setSel(true);
                }
              }}
            >
              <img src={foto(actual.id)} alt="" decoding="async" fetchPriority="high" width={640} height={640} />
              <div className="velo" />
              <div className="brillo" />
              <div className="pildora">
                <span className="punto" />
                {hechas.includes(actual.id) ? 'Hecho' : `Ahora · ${PLAN.horarios_sugeridos[actual.tipo]}`}
              </div>
              <div className="hero-texto">
                <p className="eyebrow gold">{ETIQUETA_TIPO[actual.tipo]}</p>
                <h2>{actual.nombre}</h2>
                <p className="resumen">{actual.porciones.slice(0, 2).join(' · ')}</p>
              </div>
            </a>
          </div>
        )}

        {otras.length > 0 && (
          <>
            <div className="seccion">
              <h2 className="display">Más tarde y antes</h2>
              <a href="#/semana" className="enlace-mayus">
                Semana
              </a>
            </div>
            <div className="mini-fila">
              {otras.map((c) => {
                const hecha = hechas.includes(c.id);
                return (
                  <a key={c.id} href={rutaComida(c.id)} className="carta mini" aria-label={`${ETIQUETA_TIPO[c.tipo]}: ${c.nombre}`}>
                    <div className="mini-foto">
                      <img src={foto(c.id)} alt="" loading="lazy" decoding="async" width={640} height={640} style={{ opacity: hecha ? 0.7 : 1 }} />
                      <span className="chip">{hecha ? 'Hecho' : PLAN.horarios_sugeridos[c.tipo]}</span>
                    </div>
                    <div className="mini-texto">
                      <span className="eyebrow">{ETIQUETA_TIPO[c.tipo]}</span>
                      <span className="mini-nombre">{c.nombre}</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </>
        )}
      </main>
      <BottomNav activa="hoy" />
    </div>
  );
}
