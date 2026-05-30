import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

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

import fondoBingo from "@/assets/fondo-bingo.png";
import interrogacionImg from "@/assets/interrogacion.png";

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

type FunBtnColor = "orange" | "green" | "blue" | "pink";

function FunButton({
  color,
  icon,
  children,
  onClick,
  disabled,
}: {
  color: FunBtnColor;
  icon: string;
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  const palette: Record<FunBtnColor, string> = {
    orange: "from-orange-400 to-orange-500 border-orange-600",
    green: "from-green-400 to-green-500 border-green-600",
    blue: "from-sky-400 to-blue-500 border-blue-600",
    pink: "from-pink-400 to-pink-500 border-pink-600",
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`group relative flex items-center gap-2 rounded-full border-b-[6px] bg-gradient-to-b px-5 py-3 text-white font-extrabold uppercase tracking-wide shadow-lg transition-transform hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-2 disabled:opacity-50 disabled:cursor-not-allowed ${palette[color]}`}
      style={{ textShadow: "1px 2px 0 rgba(0,0,0,0.25)" }}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-xl shadow-inner">
        {icon}
      </span>
      <span className="text-sm sm:text-base leading-tight text-left">{children}</span>
    </button>
  );
}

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
    audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
  };
  const pauseAudio = () => {
    audioRef.current?.pause();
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
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${fondoBingo})`,
        backgroundColor: "#7ec8ee",
      }}
    >
      <div className="min-h-screen w-full bg-gradient-to-b from-sky-300/0 via-sky-200/10 to-yellow-100/40">
        <header className="pt-6 pb-2 text-center px-2">
          <h1
            className="inline-block whitespace-nowrap font-black uppercase leading-none"
            style={{
              fontFamily: '"Fredoka", "Baloo 2", system-ui, sans-serif',
              fontSize: "clamp(1.6rem, 7vw, 4.5rem)",
              letterSpacing: "0.04em",
              WebkitTextStroke: "3px #ffffff",
              filter:
                "drop-shadow(3px 4px 0 rgba(109,40,217,0.85)) drop-shadow(0 6px 10px rgba(0,0,0,0.25))",
            }}
          >
            {"BINGO MUSICAL DE ANIMALES".split("").map((ch, i) => {
              const palette = [
                "#ef4444", // red
                "#f97316", // orange
                "#facc15", // yellow
                "#22c55e", // green
                "#06b6d4", // cyan
                "#3b82f6", // blue
                "#a855f7", // purple
                "#ec4899", // pink
              ];
              if (ch === " ") return <span key={i}>&nbsp;</span>;
              return (
                <span
                  key={i}
                  style={{
                    color: palette[i % palette.length],
                    display: "inline-block",
                    transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 3}deg)`,
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </h1>
        </header>


        <main className="container mx-auto space-y-6 px-4 py-6">
          {/* Botones */}
          <div className="flex flex-wrap justify-center gap-3">
            <FunButton color="orange" icon="▶" onClick={iniciarBingo}>
              Iniciar<br />Bingo
            </FunButton>
            <FunButton
              color="green"
              icon="🎲"
              onClick={siguienteAnimal}
              disabled={!started || remaining.length === 0}
            >
              Siguiente<br />Animal
            </FunButton>
            <FunButton
              color="blue"
              icon={isPlaying ? "⏸" : "🎵"}
              onClick={isPlaying ? pauseAudio : playAudio}
              disabled={!started}
            >
              {isPlaying ? "Pausa" : "Play"}
            </FunButton>
            <FunButton color="pink" icon="♻️" onClick={reiniciar}>
              Reiniciar
            </FunButton>
          </div>

          {/* Panel principal estilo cartón */}
          <div className="mx-auto max-w-3xl">
            <div
              className="relative rounded-[2.5rem] p-3 sm:p-4"
              style={{
                background: "linear-gradient(180deg, #ffb84d 0%, #ff9a2e 100%)",
                boxShadow:
                  "0 12px 0 rgba(194,65,12,0.5), 0 24px 48px rgba(0,0,0,0.25)",
              }}
            >
            <div
              className="relative rounded-[2rem] bg-gradient-to-b from-[#fff8d6] to-[#ffe9a8] p-6 sm:p-10"
              style={{
                outline: "3px dashed rgba(255,255,255,0.95)",
                outlineOffset: "-12px",
                boxShadow: "inset 0 0 0 2px rgba(234,88,12,0.25)",
              }}
            >
              <div className="flex min-h-[360px] flex-col items-center justify-center gap-4">
                {current ? (
                  revealed ? (
                    <div className="flex flex-col items-center gap-4 animate-scale-in">
                      <img
                        src={current.img}
                        alt={current.nombre}
                        className="h-64 w-64 rounded-3xl border-4 border-white object-cover shadow-xl sm:h-72 sm:w-72"
                      />
                      <p
                        className="text-4xl font-black uppercase tracking-wide"
                        style={{
                          fontFamily: '"Baloo 2", system-ui, sans-serif',
                          color: "#fff",
                          textShadow:
                            "2px 2px 0 #6d28d9, -2px -2px 0 #6d28d9, 2px -2px 0 #6d28d9, -2px 2px 0 #6d28d9",
                        }}
                      >
                        {current.nombre}
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <img
                        src={interrogacionImg}
                        alt="¿Qué animal será?"
                        className="h-64 w-64 sm:h-72 sm:w-72 drop-shadow-xl animate-pulse"
                      />
                      <p
                        className="text-center text-2xl font-extrabold"
                        style={{
                          fontFamily: '"Baloo 2", system-ui, sans-serif',
                          color: "#6d28d9",
                        }}
                      >
                        Escucha la canción...
                        <br />
                        <span className="text-3xl">¿QUÉ ANIMAL SERÁ?</span>
                      </p>
                    </div>
                  )
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <img
                      src={interrogacionImg}
                      alt="Bingo"
                      className="h-56 w-56 sm:h-64 sm:w-64 drop-shadow-xl"
                    />
                    <p
                      className="text-center text-xl sm:text-2xl font-extrabold"
                      style={{
                        fontFamily: '"Baloo 2", system-ui, sans-serif',
                        color: "#6d28d9",
                      }}
                    >
                      {started
                        ? "Pulsa “Siguiente Animal” para sacar el primero"
                        : "Pulsa “Iniciar Bingo” para empezar"}
                    </p>
                  </div>
                )}
              </div>

              {/* Contador tipo píldora */}
              <div className="mt-6 flex justify-center">
                <div
                  className="flex items-center gap-2 rounded-full border-b-4 border-purple-700 bg-gradient-to-b from-purple-400 to-purple-600 px-5 py-2 text-white font-extrabold shadow-lg"
                  style={{ textShadow: "1px 1px 0 rgba(0,0,0,0.3)" }}
                >
                  <span className="text-yellow-300 text-xl">⭐</span>
                  {called.length} / {conAudio.length} ANIMALES CANTADOS
                </div>
              </div>
            </div>
            </div>
          </div>


          {/* Historial */}
          {revealedList.length > 0 && (
            <section className="mx-auto max-w-5xl">
              <h2
                className="mb-3 text-center text-2xl font-black uppercase"
                style={{
                  fontFamily: '"Baloo 2", system-ui, sans-serif',
                  color: "#fff",
                  textShadow:
                    "2px 2px 0 #6d28d9, -2px -2px 0 #6d28d9, 2px -2px 0 #6d28d9, -2px 2px 0 #6d28d9",
                }}
              >
                Animales ya cantados ({revealedList.length})
              </h2>
              <div className="flex flex-wrap justify-center gap-3">
                {revealedList.map((a) => (
                  <div
                    key={a.id}
                    className="w-24 overflow-hidden rounded-2xl border-4 border-orange-400 bg-white text-center shadow-md"
                  >
                    <img
                      src={a.img}
                      alt={a.nombre}
                      className="aspect-square w-full object-cover"
                    />
                    <p
                      className="py-1 text-xs font-extrabold text-purple-700 uppercase"
                      style={{ fontFamily: '"Baloo 2", system-ui, sans-serif' }}
                    >
                      {a.nombre}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

// Export to silence unused warning when Button is not used elsewhere
void Button;
