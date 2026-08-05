# Escenario fijo escalable + fondo panorámico (preparación Android)

## Confirmación del concepto

Sí: **el área de juego quedará siempre fija** (mismo tamaño, posición y proporciones) y **únicamente cambiará la porción visible del fondo** según el dispositivo. Es la técnica estándar de videojuegos ("fixed stage + camera window").

## Cómo funciona el sistema

### 1. Escenario fijo ("stage") de 1280×720

Toda la interfaz del juego (panel central, botones, contador, título, historial, botones de celebración, bocadillos de confirmación) se dibuja dentro de un escenario virtual fijo de **1280×720** unidades, usando coordenadas y tamaños constantes.

- El escenario se escala con `transform: scale()` calculado como `min(anchoPantalla/1280, altoPantalla/720)`, centrado en la pantalla.
- Al ser una escala uniforme, **nada se estira ni se comprime**: en un PC, tablet o móvil el juego es una copia idéntica, solo que proyectada más grande o más pequeña.
- Si el dispositivo es más panorámico que 16:9 (ej. móvil 20:9), sobra espacio a los lados → ahí se ve más fondo.
- Si es más cuadrado (tablet 4:3), sobra arriba/abajo → el fondo también cubre esas franjas.

### 2. Fondo panorámico más ancho que el escenario

- El fondo pasa a ser una capa independiente, **anclada al centro del escenario** y escalada con el mismo factor, pero con una imagen ~35–40 % más ancha.
- Cada dispositivo muestra una "ventana" distinta de la misma ilustración:
  - PC 16:9 → parte central.
  - Móvil 20:9 → se descubren los laterales.
  - Tablet 4:3 → se ve la parte central con más cielo/césped arriba y abajo.
- Debajo del fondo panorámico se pinta una capa base (cielo azul degradado a césped) que rellena cualquier hueco extremo, para que nunca aparezcan bordes vacíos.
- Como todos los animales quedarán cerca del centro (zona del escenario), **ningún animal puede quedar cortado** en ningún dispositivo.

### 3. Safe area

El escenario de 1280×720 **es** la safe area: todos los botones, textos y paneles viven dentro de él. Solo el fondo se extiende hacia los laterales. Los botones de celebración ("Bingo Niño/Niña") seguirán pegados al marco central, dentro del escenario, así que su posición relativa no cambiará en ningún dispositivo.

## Nuevo fondo con outpainting (respuesta a tu pregunta)

Sí, puedo ampliar el fondo actual con **outpainting asistido por IA** en lugar de crear una ilustración nueva: la herramienta de edición de imagen toma tu fondo actual como entrada y extiende la escena conservando el estilo artístico.

- Limitación técnica: la salida máxima por pasada es de 1920 px de ancho. Tu fondo mide 1533 px; un +35–40 % serían ~2100 px.
- Estrategia: una pasada de outpainting a 1920 px de ancho (extensión de ambos laterales con árboles, vegetación, flores, nubes, notas musicales y huellas en el mismo estilo, desplazando los animales hacia el panel central) y, si fuera necesario llegar al 40 % exacto, un escalado final sin pérdida visible por tratarse de un fondo.
- Verificaré el resultado visualmente en el preview antes de darlo por bueno. Si alguna zona generada no convence, repito la pasada.

## Cambios en el código

1. **`src/components/GameStage.tsx`** (nuevo): contenedor que calcula el factor de escala con un listener de `resize`/`orientationchange`, centra el escenario 1280×720 y pinta detrás el fondo panorámico + capa base.
2. **`src/routes/index.tsx`**: el contenido del juego se monta dentro del `GameStage`. La lógica del bingo (sorteo aleatorio, modos manual/auto, celebraciones, diálogos) **no se toca**.
3. **`src/components/OrientationGate.tsx`**: se mantiene igual (aviso de girar en vertical).
4. **`src/assets/fondo-bingo.png`**: se reemplaza por la versión panorámica generada con outpainting.

## Beneficio para Android

Cuando empaquetemos con Capacitor, este sistema ya garantiza comportamiento idéntico en cualquier resolución Android: la WebView renderiza la página, el escenario se escala solo y el fondo cubre cualquier relación de aspecto (16:9, 18:9, 20:9, 4:3, 16:10) sin recortes ni deformaciones.

## Verificación

- Capturas en varios tamaños (móvil 20:9, tablet 4:3, escritorio 16:9) confirmando que el juego es idéntico y solo cambia el fondo visible.
- Comprobación de que todos los controles siguen funcionando (iniciar, siguiente, play/pausa, reiniciar, celebraciones).
