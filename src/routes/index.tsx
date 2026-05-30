import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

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

// Audios disponibles
import abejaAudio from "@/assets/audios/abeja.mp3";
import buhoAudio from "@/assets/audios/buho.mp3";
import caballoAudio from "@/assets/audios/caballo.mp3";
import cerditoAudio from "@/assets/audios/cerdito.mp3";
import cocodriloAudio from "@/assets/audios/cocodrilo.mp3";
import conejoAudio from "@/assets/audios/conejo.mp3";
import delfinAudio from "@/assets/audios/delfin.mp3";
import elefanteAudio from "@/assets/audios/elefante.mp3";
import erizoAudio from "@/assets/audios/erizo.mp3";
import inicioAudio from "@/assets/audios/inicio.mp3";

// Cartones
const cartonModules = import.meta.glob("@/assets/cartones/*.jpg", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const cartones = Object.entries(cartonModules)
  .map(([path, src]) => {
    const m = path.match(/carton_(\d+)\.jpg$/);
    return { num: m ? parseInt(m[1], 10) : 0, src };
  })
  .sort((a, b) => a.num - b.num);

type Animal = {
  id: string;
  nombre: string;
  img: string;
  audio?: string;
};

const animales: Animal[] = [
  { id: "abeja", nombre: "Abeja", img: abejaImg, audio: abejaAudio },
  { id: "buho", nombre: "Búho", img: buhoImg, audio: buhoAudio },
  { id: "caballo", nombre: "Caballo", img: caballoImg, audio: caballoAudio },
  { id: "cerdito", nombre: "Cerdito", img: cerditoImg, audio: cerditoAudio },
  { id: "cocodrilo", nombre: "Cocodrilo", img: cocodriloImg, audio: cocodriloAudio },
  { id: "conejo", nombre: "Conejo", img: conejoImg, audio: conejoAudio },
  { id: "delfin", nombre: "Delfín", img: delfinImg, audio: delfinAudio },
  { id: "elefante", nombre: "Elefante", img: elefanteImg, audio: elefanteAudio },
  { id: "erizo", nombre: "Erizo", img: erizoImg, audio: erizoAudio },
  { id: "gato", nombre: "Gato", img: gatoImg },
  { id: "jirafa", nombre: "Jirafa", img: jirafaImg },
  { id: "koala", nombre: "Koala", img: koalaImg },
  { id: "leon", nombre: "León", img: leonImg },
  { id: "mariposa", nombre: "Mariposa", img: mariposaImg },
  { id: "mono", nombre: "Mono", img: monoImg },
  { id: "panda", nombre: "Panda", img: pandaImg },
  { id: "perro", nombre: "Perro", img: perroImg },
  { id: "pinguino", nombre: "Pingüino", img: pinguinoImg },
  { id: "raton", nombre: "Ratón", img: ratonImg },
  { id: "serpiente", nombre: "Serpiente", img: serpienteImg },
  { id: "tortuga", nombre: "Tortuga", img: tortugaImg },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bingo de Animales" },
      { name: "description", content: "Bingo de animales con sonidos y cartones para jugar en familia." },
      { property: "og:title", content: "Bingo de Animales" },
      { property: "og:description", content: "Bingo de animales con sonidos y cartones para jugar en familia." },
    ],
  }),
  component: Index,
});

function Index() {
  const conAudio = useMemo(() => animales.filter((a) => a.audio), []);
  const [called, setCalled] = useState<string[]>([]);
  const [current, setCurrent] = useState<Animal | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const remaining = conAudio.filter((a) => !called.includes(a.id));

  const playAudio = (src: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const a = new Audio(src);
    audioRef.current = a;
    a.play().catch(() => {});
  };

  const playIntro = () => playAudio(inicioAudio);

  const sacarAnimal = () => {
    if (remaining.length === 0) return;
    const pick = remaining[Math.floor(Math.random() * remaining.length)];
    setCurrent(pick);
    setCalled((c) => [...c, pick.id]);
    if (pick.audio) playAudio(pick.audio);
  };

  const repetir = () => {
    if (current?.audio) playAudio(current.audio);
  };

  const reiniciar = () => {
    setCalled([]);
    setCurrent(null);
    audioRef.current?.pause();
  };

  useEffect(() => {
    return () => audioRef.current?.pause();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-yellow-50">
      <header className="border-b bg-white/70 backdrop-blur">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-4">
          <h1 className="text-2xl font-bold text-orange-700 sm:text-3xl">
            🎉 Bingo de Animales
          </h1>
          <Button onClick={playIntro} variant="secondary">
            ▶ Presentación del juego
          </Button>
        </div>
      </header>

      <main className="container mx-auto space-y-10 px-4 py-8">
        {/* Caller */}
        <section className="grid gap-6 md:grid-cols-[1fr_auto]">
          <Card className="flex flex-col items-center justify-center gap-4 p-6 text-center shadow-lg">
            {current ? (
              <>
                <img
                  src={current.img}
                  alt={current.nombre}
                  className="h-48 w-48 rounded-2xl object-cover shadow-md sm:h-64 sm:w-64"
                />
                <p className="text-3xl font-extrabold text-orange-700">
                  {current.nombre}
                </p>
              </>
            ) : (
              <div className="py-12 text-muted-foreground">
                <p className="text-xl">Pulsa “Siguiente animal” para empezar</p>
              </div>
            )}
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button size="lg" onClick={sacarAnimal} disabled={remaining.length === 0}>
                🎲 Siguiente animal
              </Button>
              <Button size="lg" variant="outline" onClick={repetir} disabled={!current}>
                🔊 Repetir
              </Button>
              <Button size="lg" variant="ghost" onClick={reiniciar}>
                ♻️ Reiniciar
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              {called.length} / {conAudio.length} animales sacados
            </p>
          </Card>
        </section>

        {/* Historial */}
        <section>
          <h2 className="mb-3 text-xl font-semibold">Animales que han salido</h2>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9">
            {conAudio.map((a) => {
              const out = called.includes(a.id);
              return (
                <div
                  key={a.id}
                  className={`overflow-hidden rounded-xl border-2 text-center transition ${
                    out
                      ? "border-orange-500 bg-white opacity-100"
                      : "border-transparent bg-white/40 opacity-40"
                  }`}
                >
                  <img src={a.img} alt={a.nombre} className="aspect-square w-full object-cover" />
                  <p className="py-1 text-xs font-medium">{a.nombre}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            (Por ahora hay {conAudio.length} animales con sonido. Los demás se añadirán cuando subas sus audios.)
          </p>
        </section>

        {/* Cartones */}
        <section>
          <h2 className="mb-3 text-xl font-semibold">Cartones ({cartones.length})</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {cartones.map((c) => (
              <Dialog key={c.num}>
                <DialogTrigger asChild>
                  <button className="group overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-lg">
                    <img
                      src={c.src}
                      alt={`Cartón ${c.num}`}
                      className="aspect-square w-full object-cover transition group-hover:scale-105"
                    />
                    <p className="py-1 text-sm font-semibold">Cartón {c.num}</p>
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl">
                  <img src={c.src} alt={`Cartón ${c.num}`} className="w-full rounded-lg" />
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
