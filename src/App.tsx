import { useEffect } from 'react';
import { useRuta } from './hooks';
import { Hoy } from './screens/Hoy';
import { Semana } from './screens/Semana';
import { Detalle } from './screens/Detalle';
import { Compras } from './screens/Compras';

export function App() {
  const ruta = useRuta();
  const clave = ruta.nombre === 'comida' ? `comida/${ruta.id}` : ruta.nombre;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [clave]);

  switch (ruta.nombre) {
    case 'semana':
      return <Semana />;
    case 'compras':
      return <Compras />;
    case 'comida':
      return <Detalle key={ruta.id} id={ruta.id} />;
    default:
      return <Hoy />;
  }
}
