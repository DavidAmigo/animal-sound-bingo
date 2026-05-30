import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Animal images
import abejaImg from "@/assets/animales/abeja.jpg";
import buhoImg from "@/assets/animales/buho.jpg";
import caballoImg from "@/assets/animales/caballo.jpg";
import cerditoImg from "@/assets/animales/cerdito.jpg";
import cocodriloImg from "@/assets/animales/cocodrilo.jpg";
import conejoImg from "@/assets/animales/conejo.jpg";
import delfinImg from "@/assets/animales/delfin.jpg";
import elefanteImg from "@/assets/animales/elefante.jpg";
import erizoImg from "@/assets/animales/erizo.jpg";
import gatoImg from "@/assets/animales/gato.jpg";
import jirafaImg from "@/assets/animales/jirafa.jpg";
import koalaImg from "@/assets/animales/koala.jpg";
import leonImg from "@/assets/animales/leon.jpg";
import mariposaImg from "@/assets/animales/mariposa.jpg";
import monoImg from "@/assets/animales/mono.jpg";
import pandaImg from "@/assets/animales/panda.jpg";
import perroImg from "@/assets/animales/perro.jpg";
import pinguinoImg from "@/assets/animales/pinguino.jpg";
import ratonImg from "@/assets/animales/raton.jpg";
import serpienteImg from "@/assets/animales/serpiente.jpg";
import tortugaImg from "@/assets/animales/tortuga.jpg";

// Audios
import abejaAudio from "@/assets/audios/abeja.mp3";
import buhoAudio from "@/assets/audios/buho.mp3";
import caballoAudio from "@/assets/audios/caballo.mp3";
import cerditoAudio from "@/assets/audios/cerdito.mp3";
import cocodriloAudio from "@/assets/audios/cocodrilo.mp3";
import conejoAudio from "@/assets/audios/conejo.mp3";
import delfinAudio from "@/assets/audios/delfin.mp3";
import elefanteAudio from "@/assets/audios/elefante.mp3";
import erizoAudio from "@/assets/audios/erizo.mp3";
import gatoAudio from "@/assets/audios/gato.mp3";
import jirafaAudio from "@/assets/audios/jirafa.mp3";
import koalaAudio from "@/assets/audios/koala.mp3";
import leonAudio from "@/assets/audios/leon.mp3";
import mariposaAudio from "@/assets/audios/mariposa.mp3";
import monoAudio from "@/assets/audios/mono.mp3";
import pandaAudio from "@/assets/audios/panda.mp3";
import perroAudio from "@/assets/audios/perro.mp3";
import pinguinoAudio from "@/assets/audios/pinguino.mp3";
import ratonAudio from "@/assets/audios/raton.mp3";
import serpienteAudio from "@/assets/audios/serpiente.mp3";
import tortugaAudio from "@/assets/audios/tortuga.mp3";
import inicioAudio from "@/assets/audios/inicio.mp3";

// Cartones (solo carga interna, no se muestran)
const cartonModules = import.meta.glob("@/assets/cartones/*.jpg", {
  eager: true,
  import: "default",
}) as Record<string, string>;

export const cartones = Object.entries(cartonModules)
  .map(([path, src]) => {
    const m = path.match(/carton_(\d+)\.jpg$/);
    return { num: m ? parseInt(m[1], 10) : 0, src, animales: [] as string[] };
  })
  .sort((a, b) => a.num - b.num);

type Animal = {
  id: string;
  nombre: string;
  img: string;
  audio?: string;
  /** Segundo del audio en el que se revela el animal */
  revealTime?: number;
};

const animales: Animal[] = [
  { id: "abeja", nombre: "Abeja", img: abejaImg, audio: abejaAudio, revealTime: 24 },
  { id: "buho", nombre: "Búho", img: buhoImg, audio: buhoAudio, revealTime: 34 },
  { id: "caballo", nombre: "Caballo", img: caballoImg, audio: caballoAudio, revealTime: 33 },
  { id: "cerdito", nombre: "Cerdito", img: cerditoImg, audio: cerditoAudio, revealTime: 29 },
  { id: "cocodrilo", nombre: "Cocodrilo", img: cocodriloImg, audio: cocodriloAudio, revealTime: 29 },
  { id: "conejo", nombre: "Conejo", img: conejoImg, audio: conejoAudio, revealTime: 31 },
  { id: "delfin", nombre: "Delfín", img: delfinImg, audio: delfinAudio, revealTime: 31 },
  { id: "elefante", nombre: "Elefante", img: elefanteImg, audio: elefanteAudio, revealTime: 27 },
  { id: "erizo", nombre: "Erizo", img: erizoImg, audio: erizoAudio, revealTime: 29 },
  { id: "gato", nombre: "Gato", img: gatoImg, audio: gatoAudio, revealTime: 32 },
  { id: "jirafa", nombre: "Jirafa", img: jirafaImg, audio: jirafaAudio, revealTime: 39 },
  { id: "koala", nombre: "Koala", img: koalaImg, audio: koalaAudio, revealTime: 26 },
  { id: "leon", nombre: "León", img: leonImg, audio: leonAudio, revealTime: 34 },
  { id: "mariposa", nombre: "Mariposa", img: mariposaImg, audio: mariposaAudio, revealTime: 37 },
  { id: "mono", nombre: "Mono", img: monoImg, audio: monoAudio, revealTime: 29 },
  { id: "panda", nombre: "Panda", img: pandaImg, audio: pandaAudio, revealTime: 32 },
  { id: "perro", nombre: "Perro", img: perroImg, audio: perroAudio, revealTime: 29 },
  { id: "pinguino", nombre: "Pingüino", img: pinguinoImg, audio: pinguinoAudio, revealTime: 39 },
  { id: "raton", nombre: "Ratón", img: ratonImg, audio: ratonAudio, revealTime: 23 },
  { id: "serpiente", nombre: "Serpiente", img: serpienteImg, audio: serpienteAudio, revealTime: 34 },
  { id: "tortuga", nombre: "Tortuga", img: tortugaImg, audio: tortugaAudio, revealTime: 32 },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bingo Musical de Animales" },
      { name: "description", content: "Bingo musical de animales con sonidos para jugar en familia." },
    ],
  }),
  component: Index,
});

function Index() {
  const conAudio = useMemo(() => animales.filter((a) => a.audio), []);
  const [called, setCalled] = useState<Animal[]>([]);
  const [revealedList, setRevealedList] = useState<Animal[]>([]);
  const [current, setCurrent] = useState<Animal | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [started, setStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const remaining = conAudio.filter((a) => !called.some((c) => c.id === a.id));

  const playAudio = () => {
    const a = audioRef.current;
    if (!a) return;
    a.play().then(() => setIsPlaying(true)).catch(() => {});
  };
  const pauseAudio = () => {
    const a = audioRef.current;
    if (!a) return;
    a.pause();
    setIsPlaying(false);
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.ontimeupdate = null;
      audioRef.current.onended = null;
      audioRef.current = null;
    }
    setIsPlaying(false);
  };

  const iniciarBingo = () => {
    stopAudio();
    setStarted(true);
    setCalled([]);
    setRevealedList([]);
    setCurrent(null);
    setRevealed(false);
    const a = new Audio(inicioAudio);
    audioRef.current = a;
    a.onended = () => setIsPlaying(false);
    a.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  const siguienteAnimal = () => {
    if (remaining.length === 0) return;
    stopAudio();
    const pick = remaining[Math.floor(Math.random() * remaining.length)];
    setCurrent(pick);
    setCalled((c) => [...c, pick]);
    setRevealed(false);
    if (pick.audio) {
      const a = new Audio(pick.audio);
      audioRef.current = a;
      const reveal = pick.revealTime ?? 0;
      let done = false;
      a.ontimeupdate = () => {
        if (!done && a.currentTime >= reveal) {
          done = true;
          setRevealed(true);
          setRevealedList((list) =>
            list.some((x) => x.id === pick.id) ? list : [...list, pick],
          );
        }
      };
      a.onended = () => setIsPlaying(false);
      a.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      setRevealed(true);
      setRevealedList((list) =>
        list.some((x) => x.id === pick.id) ? list : [...list, pick],
      );
    }
  };

  const reiniciar = () => {
    stopAudio();
    setCalled([]);
    setRevealedList([]);
    setCurrent(null);
    setRevealed(false);
    setStarted(false);
  };

  useEffect(() => stopAudio, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      <header className="border-b bg-white/70 backdrop-blur">
        <div className="container mx-auto px-4 py-4 text-center">
          <h1 className="text-3xl font-extrabold text-orange-700 sm:text-4xl">
            🎶 Bingo Musical de Animales
          </h1>
        </div>
      </header>

      <main className="container mx-auto space-y-8 px-4 py-8">
        {/* Botones */}
        <div className="flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={iniciarBingo} variant="default">
            ▶ Iniciar Bingo
          </Button>
          <Button
            size="lg"
            onClick={siguienteAnimal}
            disabled={!started || remaining.length === 0}
          >
            🎲 Siguiente animal
          </Button>
          <Button
            size="lg"
            variant="secondary"
            onClick={isPlaying ? pauseAudio : playAudio}
            disabled={!started}
          >
            {isPlaying ? "⏸ Pausa" : "▶ Play"}
          </Button>
          <Button size="lg" variant="outline" onClick={reiniciar}>
            ♻️ Reiniciar
          </Button>
        </div>

        {/* Zona principal: interrogación o animal */}
        <Card className="flex min-h-[420px] flex-col items-center justify-center gap-4 p-8 shadow-lg">
          {current ? (
            revealed ? (
              <div className="flex flex-col items-center gap-4 animate-scale-in">
                <img
                  src={current.img}
                  alt={current.nombre}
                  className="h-64 w-64 rounded-3xl object-cover shadow-xl sm:h-80 sm:w-80"
                />
                <p className="text-4xl font-extrabold uppercase tracking-wide text-orange-700">
                  {current.nombre}
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <div className="flex h-64 w-64 items-center justify-center rounded-3xl bg-orange-200 shadow-xl sm:h-80 sm:w-80 pulse">
                  <span className="text-[12rem] font-extrabold leading-none text-orange-700">
                    ?
                  </span>
                </div>
                <p className="text-lg text-muted-foreground">
                  Escucha la canción... ¿qué animal será?
                </p>
              </div>
            )
          ) : (
            <div className="text-center text-muted-foreground">
              <p className="text-2xl">
                {started
                  ? "Pulsa “Siguiente animal” para sacar el primero"
                  : "Pulsa “Iniciar Bingo” para empezar"}
              </p>
            </div>
          )}
          <p className="text-sm text-muted-foreground">
            {called.length} / {conAudio.length} animales cantados
          </p>
        </Card>

        {/* Historial permanente de animales revelados */}
        {revealedList.length > 0 && (
          <section>
            <h2 className="mb-3 text-center text-xl font-semibold">
              Animales ya cantados ({revealedList.length})
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {revealedList.map((a) => (
                <div
                  key={a.id}
                  className="w-24 overflow-hidden rounded-xl border-2 border-orange-500 bg-white text-center shadow-sm"
                >
                  <img
                    src={a.img}
                    alt={a.nombre}
                    className="aspect-square w-full object-cover"
                  />
                  <p className="py-1 text-xs font-medium">{a.nombre}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
