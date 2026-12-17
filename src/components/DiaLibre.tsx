import { PLAN } from '../data';

/** Domingo: día libre con las opciones para comer fuera de casa. */
export function DiaLibre({ etiqueta, titulo }: { etiqueta: string; titulo: string }) {
  return (
    <section className="libre carta-estatica">
      <p className="eyebrow gold">{etiqueta}</p>
      <h2 className="display">{titulo}</h2>
      <p className="libre-texto">Hoy eliges tú. Si comes fuera, estas opciones siguen tu plan:</p>
      <div className="libre-lista">
        {PLAN.comidas_fuera_de_casa.map((o) => (
          <details key={o.nombre}>
            <summary>{o.nombre}</summary>
            <ul>
              {o.porciones.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
