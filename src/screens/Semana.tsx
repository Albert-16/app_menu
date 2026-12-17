import { useState } from 'react';
import { PLAN } from '../data';
import { useAhora, foto } from '../hooks';
import { DIAS_CORTOS, DIAS_LARGOS, diaIndice, fechasSemana } from '../lib/dates';
import { ETIQUETA_TIPO, comidasOrdenadas } from '../lib/meals';
import { rutaComida } from '../lib/router';
import { BottomNav } from '../components/BottomNav';
import { DiaLibre } from '../components/DiaLibre';

export function Semana() {
  const ahora = useAhora();
  const fechas = fechasSemana(ahora);
  const [dia, setDia] = useState(() => diaIndice(new Date()));
  const [sel, setSel] = useState<string | null>(null);
  const comidas = dia < 6 ? comidasOrdenadas(PLAN.dias[dia]) : [];

  return (
    <div className="app">
      <main className="pantalla">
        <header className="cabecera">
          <div>
            <p className="eyebrow">Plan de tu nutricionista</p>
            <h1 className="display titulo">La carta de la semana</h1>
          </div>
        </header>

        <div className="dias" role="group" aria-label="Día de la semana">
          {fechas.map((f, i) => (
            <button
              key={i}
              type="button"
              className="dia"
              aria-pressed={i === dia}
              aria-label={`${DIAS_LARGOS[i]} ${f.getDate()}`}
              onClick={() => {
                setDia(i);
                setSel(null);
              }}
            >
              <span>{DIAS_CORTOS[i]}</span>
              <span className="dia-num">{f.getDate()}</span>
            </button>
          ))}
        </div>

        {dia === 6 ? (
          <DiaLibre etiqueta="Domingo" titulo="Día libre" />
        ) : (
          <div className="lista-cartas">
            {comidas.map((c) => {
              const on = sel === c.id;
              return (
                <div key={c.id} className="carta fila-carta" data-sel={on}>
                  <button type="button" className="fila-btn" aria-pressed={on} onClick={() => setSel(on ? null : c.id)}>
                    <img src={foto(c.id)} alt="" loading="lazy" decoding="async" width={640} height={640} />
                    <div className="fila-texto" style={{ paddingBottom: on ? 32 : 12 }}>
                      <span className="eyebrow">
                        {ETIQUETA_TIPO[c.tipo]} · {PLAN.horarios_sugeridos[c.tipo]}
                      </span>
                      <span className="fila-nombre">{c.nombre}</span>
                    </div>
                  </button>
                  {on && (
                    <a href={rutaComida(c.id)} className="ver-receta">
                      Ver receta →
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
      <BottomNav activa="semana" />
    </div>
  );
}
