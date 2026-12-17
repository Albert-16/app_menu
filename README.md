# App de comidas

App web instalable (PWA) para seguir el plan nutricional semanal: comida del día, menú de la semana, detalle de cada plato (porciones indicadas y preparación sugerida) y lista de compras semanal o mensual. Todo en español, pensada para iPhone y tablet.

Por ahora no hay servidor: el plan es un JSON estático y lo que marcas (comidas hechas, ítems del mercado) se guarda en el `localStorage` del dispositivo, detrás de `src/lib/storage.ts` para poder cambiarlo por sincronización en la nube más adelante.

## Cómo correrla

```bash
npm install
npm run dev        # desarrollo en http://localhost:5173
npm test           # pruebas unitarias (Vitest)
npm run build      # genera dist/ (app + service worker)
npm run preview    # sirve dist/ para probar la PWA
```

La app usa rutas con `#` (`#/`, `#/semana`, `#/comida/:id`, `#/compras`) y `base: './'`, así que `dist/` se puede publicar tal cual en GitHub Pages bajo un subdirectorio, sin configuración de servidor.

## Cómo actualizar el plan cuando llegue un PDF nuevo

1. Reemplaza `src/data/plan.json` con el plan nuevo (mismo formato: `dias[]` de lunes a sábado con `comidas[]`, `horarios_sugeridos`, etc.).
2. Reemplaza las fotos en `public/fotos/`: un `.jpg` por comida, llamado igual que su `id` (por ejemplo `mie-almuerzo.jpg`).
3. `npm test && npm run build` y vuelve a publicar `dist/`.

Notas:
- El domingo es día libre y no va en `dias`; la app muestra las opciones de `comidas_fuera_de_casa`.
- Los pasos de `preparacion_sugerida` no son de la nutricionista; la app siempre los muestra con la etiqueta "Preparación sugerida".
- La lista de compras se calcula sola sumando los `ingredientes` de lunes a sábado (mismo nombre y unidad); "Mensual" es la semanal por 4.
- Los iconos se regeneran con `python3 scripts/make-icons.py` (requiere Pillow).

## Instalar en el iPhone

1. Abre la dirección de la app en **Safari**.
2. Toca **Compartir** (el cuadrado con la flecha hacia arriba).
3. Elige **Agregar a inicio**.

En Android/tablet, desde Chrome: menú › **Instalar app**. Después de la primera visita funciona sin conexión.
