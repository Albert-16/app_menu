import { useMemo, useState } from 'react';
import { PLAN } from '../data';
import { useAhora } from '../hooks';
import { semanaIso } from '../lib/dates';
import { MULTIPLICADOR, agregarCompras, formatearCantidad, type Periodo } from '../lib/shopping';
import { almacen, alternarMarcado, leerMarcados, reiniciarMarcados } from '../lib/storage';
import { BottomNav } from '../components/BottomNav';

export function Compras() {
  const semana = semanaIso(useAhora());
  const [periodo, setPeriodo] = useState<Periodo>('semanal');
  const [marcados, setMarcados] = useState(() => leerMarcados(almacen, semana, 'semanal'));

  const grupos = useMemo(() => agregarCompras(PLAN, MULTIPLICADOR[periodo]), [periodo]);
  const total = grupos.reduce((n, g) => n + g.items.length, 0);
  const listos = grupos.reduce((n, g) => n + g.items.filter((i) => marcados.includes(i.clave)).length, 0);

  const cambiar = (p: Periodo) => {
    setPeriodo(p);
    setMarcados(leerMarcados(almacen, semana, p));
  };

  return (
    <div className="app">
      <main className="pantalla">
        <header className="cabecera">
          <div>
            <p className="eyebrow">Calculada desde tu menú</p>
            <h1 className="display titulo">El mercado</h1>
          </div>
          <div className="contador" aria-live="polite">
            <p className="num">
              {listos}/{total}
            </p>
            <p>en el carrito</p>
          </div>
        </header>

        <div className="segmento" role="group" aria-label="Periodo">
          {(['semanal', 'mensual'] as const).map((p) => (
            <button key={p} type="button" aria-pressed={periodo === p} onClick={() => cambiar(p)}>
              {p === 'semanal' ? 'Semanal' : 'Mensual'}
            </button>
          ))}
        </div>
        <div className="resumen-compra">
          <p>
            {periodo === 'semanal'
              ? 'Cantidades para esta semana, de lunes a sábado.'
              : 'Cantidades para 4 semanas, de lunes a sábado.'}
          </p>
          <button type="button" className="reiniciar" onClick={() => { reiniciarMarcados(almacen, semana, periodo); setMarcados([]); }}>
            Reiniciar lista
          </button>
        </div>

        <div className="grupos">
          {grupos.map((g) => (
            <section key={g.id} className="grupo">
              <div className="grupo-cab">
                <h2 className="display">{g.titulo}</h2>
                <span />
              </div>
              {g.items.map((it) => {
                const hecho = marcados.includes(it.clave);
                return (
                  <button
                    key={it.clave}
                    type="button"
                    className={`item${hecho ? ' hecho' : ''}`}
                    aria-pressed={hecho}
                    onClick={() => setMarcados(alternarMarcado(almacen, semana, periodo, it.clave))}
                  >
                    <span className="marca">
                      {hecho && (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0E1311" strokeWidth="3" aria-hidden="true">
                          <path d="M5 12l5 5 9-10" />
                        </svg>
                      )}
                    </span>
                    <span className="item-nombre">{it.nombre}</span>
                    <span className="item-cant">{formatearCantidad(it.cantidad, it.unidad)}</span>
                  </button>
                );
              })}
            </section>
          ))}
        </div>
      </main>
      <BottomNav activa="compras" />
    </div>
  );
}
