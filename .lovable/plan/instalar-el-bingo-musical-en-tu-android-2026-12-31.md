# Instalar el Bingo Musical en tu Android

La app ya está hecha en este proyecto y lleva dentro todo el juego: las 21 imágenes, las canciones, el vídeo de celebración y las letras. No carga nada de Internet, así que no hace falta publicar la web antes de probarla.

## Pasos desde el ordenador

1. Abre el proyecto en Lovable y mira el panel de la vista rápida del móvil (el teléfono que se ve a un lado).
2. Pulsa el botón **Install** en la barra de esa vista rápida.
3. Elige **Try on Android**.
4. Lovable compila la app y te muestra un enlace o un código para abrirlo desde el móvil.
5. Abre ese enlace con el propio Android y acepta el aviso de "origen desconocido" si te lo muestra.
6. Se instalará como **Bingo Musical de Animales**. Ábrela: saldrá en horizontal, a pantalla completa y funcionará sin conexión.

## Si ya tienes el proyecto abierto en el móvil

- Pulsa **Install** en la barra de la vista rápida, o **Install on your phone** en el menú de la previsualización.
- Después elige **Install the app** para descargarla directamente al teléfono.

## Qué probar cuando la tengas instalada

- Que se abre siempre en horizontal y a pantalla completa.
- Que la pantalla no se apaga mientras suenan las canciones.
- El modo Manual y el Automático con su espera de 1 a 5 segundos.
- Pausa y Play sobre la misma canción, sin saltar al siguiente animal.
- Los botones Bingo Niño y Bingo Niña con su vídeo y su audio de felicitación.
- Que todo funciona con el móvil sin Internet.

## Detalles técnicos

- La app vive en la carpeta `expo/` y es un port del juego web.
- Todos los recursos se empaquetan desde `expo/assets/` o desde paquetes de npm: sin URLs remotas, sin WebView.
- `expo/app.json` fija `orientation: "landscape"` y el icono de la app.
- El vídeo de celebración va a 1280x720 y sin pista de audio, para que la app pese menos.
