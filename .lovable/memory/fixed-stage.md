---
name: Arquitectura de escenario fijo (safe area)
description: El juego usa un escenario fijo de 1280×720 escalado uniformemente; prohibido usar vw/vh/clamp en la UI del juego
type: design
---

La interfaz del Bingo vive dentro de un "escenario" fijo de 1280×720 px (`src/components/GameStage.tsx`) que se escala con `transform: scale()` para ajustarse a cualquier pantalla (estilo videojuego).

Reglas:
- Nunca usar `vw`, `vh`, `clamp()` con unidades de viewport ni breakpoints `sm:`/`md:` en el markup del juego; todo son píxeles fijos del escenario.
- Solo el fondo panorámico (`src/assets/fondo-bingo.png`, 1920×815, generado por outpainting) cambia: se ve más o menos de sus laterales según la relación de aspecto. Los animales del fondo están cerca del centro para que nunca queden cortados.
- Huecos letterbox (4:3, cuadradas): copia desenfocada a pantalla completa con `object-cover`.
- Preparado para Android/Capacitor en horizontal 16:9: a escala 1 no hay huecos.
