import { useState } from 'react';
import { PLAN } from '../data';
import { useAhora, foto } from '../hooks';
import { DIAS_LARGOS, diaDeId, fechaClave, fechasSemana } from '../lib/dates';
import { ETIQUETA_TIPO, buscarComida } from '../lib/meals';
import { alternarHecha, almacen, leerHechas } from '../lib/storage';

export function Detalle({ id }: { id: string }) {
  const comida = buscarComida(PLAN, id);
  // La comida se marca en la fecha de su día dentro de la semana actual (no siempre hoy).
  const ahora = useAhora();
  const fecha = fechaClave(fechasSemana(ahora)[Math.max(0, diaDeId(id))]);
  const [hechas, setHechas] = useState(() => leerHechas(almacen, fecha));
  const [tab, setTab] = useState<'ing' | 'prep'>('ing');

  const volver = () => {
    if (window.history.length > 1) window.history.back();
    else window.location.hash = '#/';
  };

  if (!comida) {
    return (
      <div className="app">
        <main className="pantalla vacio">
          <p className="display">No encontré esa comida.</p>
          <a href="#/" className="enlace-mayus">
            Volver a Hoy
          </a>
        </main>
      </div>
    );
  }

  const hecha = hechas.includes(id);
  const dia = DIAS_LARGOS[diaDeId(id)] ?? '';
  const hora = PLAN.horarios_sugeridos[comida.tipo];

  return (
    <div className="app detalle">
      <div className="detalle-hero">
        <img src={foto(id)} alt={comida.nombre} decoding="async" fetchPriority="high" width={640} height={640} />
        <div className="detalle-velo" />
        <button type="button" className="atras" aria-label="Volver" onClick={volver}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>
        <div className="detalle-titulo">
          <p className="eyebrow gold">
            {ETIQUETA_TIPO[comida.tipo]} · {dia}
          </p>
          <h1>{comida.nombre}</h1>
        </div>
      </div>

      <div className="tiles">
        <div className="tile">
          <p className="tile-num">{hora}</p>
          <p>hora sugerida</p>
        </div>
        <div className="tile">
          <p className="tile-num">{comida.porciones.length}</p>
          <p>{comida.porciones.length === 1 ? 'porción indicada' : 'porciones indicadas'}</p>
        </div>
        <div className="tile">
          <p className="tile-num">{comida.ingredientes.length}</p>
          <p>ingredientes</p>
        </div>
      </div>

      <div role="tablist" aria-label="Detalle" className="tabs">
        <button type="button" role="tab" id="tab-ing" aria-controls="panel-ing" aria-selected={tab === 'ing'} onClick={() => setTab('ing')}>
          Ingredientes
        </button>
        <button type="button" role="tab" id="tab-prep" aria-controls="panel-prep" aria-selected={tab === 'prep'} onClick={() => setTab('prep')}>
          Preparación
        </button>
      </div>

      {tab === 'ing' ? (
        <div className="panel" role="tabpanel" id="panel-ing" aria-labelledby="tab-ing">
          <p className="nota">Porción indicada por tu nutricionista</p>
          <ul className="porciones">
            {comida.porciones.map((p) => (
              <li key={p}>
                <span className="rombo" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="panel pasos" role="tabpanel" id="panel-prep" aria-labelledby="tab-prep">
          <span className="insignia">Preparación sugerida</span>
          <ol>
            {comida.preparacion_sugerida.map((s, i) => (
              <li key={i}>
                <span className="paso-n" aria-hidden="true">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="barra-accion">
        <button
          type="button"
          className={`btn-oro${hecha ? ' hecha' : ''}`}
          aria-pressed={hecha}
          onClick={() => setHechas(alternarHecha(almacen, fecha, id))}
        >
          {hecha ? 'Comida ✓ · Desmarcar' : 'Marcar como comida'}
        </button>
      </div>
    </div>
  );
}
