// Todos los recursos del juego van dentro de la app: nada se descarga de Internet.
import type { AnimalId } from "./bingo";

export const animalImages: Record<AnimalId, number> = {
  abeja: require("../assets/game/animales/abeja.png"),
  buho: require("../assets/game/animales/buho.png"),
  caballo: require("../assets/game/animales/caballo.png"),
  cerdito: require("../assets/game/animales/cerdito.png"),
  cocodrilo: require("../assets/game/animales/cocodrilo.png"),
  conejo: require("../assets/game/animales/conejo.png"),
  delfin: require("../assets/game/animales/delfin.png"),
  elefante: require("../assets/game/animales/elefante.png"),
  erizo: require("../assets/game/animales/erizo.png"),
  gato: require("../assets/game/animales/gato.png"),
  jirafa: require("../assets/game/animales/jirafa.png"),
  koala: require("../assets/game/animales/koala.png"),
  leon: require("../assets/game/animales/leon.png"),
  mariposa: require("../assets/game/animales/mariposa.png"),
  mono: require("../assets/game/animales/mono.png"),
  panda: require("../assets/game/animales/panda.png"),
  perro: require("../assets/game/animales/perro.png"),
  pinguino: require("../assets/game/animales/pinguino.png"),
  raton: require("../assets/game/animales/raton.png"),
  serpiente: require("../assets/game/animales/serpiente.png"),
  tortuga: require("../assets/game/animales/tortuga.png"),
};

export const animalAudios: Record<AnimalId, number> = {
  abeja: require("../assets/game/audios/abeja.mp3"),
  buho: require("../assets/game/audios/buho.mp3"),
  caballo: require("../assets/game/audios/caballo.mp3"),
  cerdito: require("../assets/game/audios/cerdito.mp3"),
  cocodrilo: require("../assets/game/audios/cocodrilo.mp3"),
  conejo: require("../assets/game/audios/conejo.mp3"),
  delfin: require("../assets/game/audios/delfin.mp3"),
  elefante: require("../assets/game/audios/elefante.mp3"),
  erizo: require("../assets/game/audios/erizo.mp3"),
  gato: require("../assets/game/audios/gato.mp3"),
  jirafa: require("../assets/game/audios/jirafa.mp3"),
  koala: require("../assets/game/audios/koala.mp3"),
  leon: require("../assets/game/audios/leon.mp3"),
  mariposa: require("../assets/game/audios/mariposa.mp3"),
  mono: require("../assets/game/audios/mono.mp3"),
  panda: require("../assets/game/audios/panda.mp3"),
  perro: require("../assets/game/audios/perro.mp3"),
  pinguino: require("../assets/game/audios/pinguino.mp3"),
  raton: require("../assets/game/audios/raton.mp3"),
  serpiente: require("../assets/game/audios/serpiente.mp3"),
  tortuga: require("../assets/game/audios/tortuga.mp3"),
};

export const inicioAudio: number = require("../assets/game/audios/inicio.mp3");
export const bingoCampeonAudio: number = require("../assets/game/audios/bingo_campeon.mp3");
export const bingoCampeonaAudio: number = require("../assets/game/audios/bingo_campeona.mp3");
export const celebracionVideo: number = require("../assets/game/video/celebracion_bingo.mp4");
export const fondoImg: number = require("../assets/game/fondo.png");
export const interrogacionImg: number = require("../assets/game/interrogacion.png");
