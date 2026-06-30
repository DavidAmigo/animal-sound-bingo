import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { STOP_ALL_EVENT } from "@/lib/platform/app-control";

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
import celebracionNinoAudio from "@/assets/audios/celebracion_nino.mp3";
import celebracionNinaAudio from "@/assets/audios/celebracion_nina.mp3";
import bingoCampeonAudio from "@/assets/audios/bingo_campeon.mp3";
import bingoCampeonaAudio from "@/assets/audios/bingo_campeona.mp3";
import celebracionVideo from "@/assets/videos/celebracion_bingo.mp4";

import fondoBingo from "@/assets/fondo-bingo.png";
import interrogacionImg from "@/assets/interrogacion.png";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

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
  { id: "pinguino", nombre: "Pingüino", img: pinguinoImg, audio: pinguinoAudio, revealTime: 40 },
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
  small,
}: {
  color: FunBtnColor;
  icon: string;
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  small?: boolean;
}) {
  const palette: Record<FunBtnColor, { from: string; to: string; ring: string; iconBg: string; iconColor: string }> = {
    orange: { from: "#ffb547", to: "#ff7a00", ring: "#c2410c", iconBg: "#ffffff", iconColor: "#ff7a00" },
    green:  { from: "#9be36b", to: "#3fa531", ring: "#166534", iconBg: "#ffffff", iconColor: "#15803d" },
    blue:   { from: "#7fd0ff", to: "#2b8ee0", ring: "#1d4ed8", iconBg: "#ffffff", iconColor: "#2563eb" },
    pink:   { from: "#ff8fc4", to: "#ec4899", ring: "#9d174d", iconBg: "#ffffff", iconColor: "#db2777" },
  };
  const c = palette[color];
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`group relative inline-flex items-center gap-2 rounded-full font-extrabold uppercase tracking-wide transition-transform hover:-translate-y-0.5 active:translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed ${small ? "px-2 py-1 text-[10px] sm:text-xs" : "px-3 py-1.5 text-xs sm:text-sm"}`}
      style={{
        background: `linear-gradient(180deg, ${c.from} 0%, ${c.to} 100%)`,
        border: "4px solid #ffffff",
        boxShadow: `0 0 0 3px ${c.ring}, 0 6px 0 rgba(0,0,0,0.18), 0 8px 16px rgba(0,0,0,0.2)`,
        textShadow: "1px 2px 0 rgba(0,0,0,0.3)",
      }}
    >
      <span
        className="flex items-center justify-center rounded-full font-black"
        style={{
          width: small ? "clamp(20px, 2.4vw, 28px)" : "clamp(28px, 3.2vw, 38px)",
          height: small ? "clamp(20px, 2.4vw, 28px)" : "clamp(28px, 3.2vw, 38px)",
          fontSize: small ? "clamp(10px, 1.4vw, 14px)" : "clamp(14px, 2vw, 18px)",
          background: c.iconBg,
          color: c.iconColor,
          border: `2px solid ${c.ring}`,
          boxShadow: "inset 0 -2px 0 rgba(0,0,0,0.08)",
        }}
      >
        {icon}
      </span>
      <span className="leading-tight text-left whitespace-nowrap">{children}</span>
    </button>
  );
}


function Index() {
  const conAudio = useMemo(() => animales.filter((a) => a.audio), []);
  const [queue, setQueue] = useState<Animal[]>([]);
  const [called, setCalled] = useState<Animal[]>([]);
  const [revealedList, setRevealedList] = useState<Animal[]>([]);
  const [current, setCurrent] = useState<Animal | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [started, setStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [songPlaying, setSongPlaying] = useState(false);
  const [confirmAction, setConfirmAction] = useState<null | "iniciar" | "reiniciar">(null);
  const [celebrating, setCelebrating] = useState<null | "nino" | "nina">(null);

  // Modo de juego
  const [mode, setMode] = useState<"manual" | "auto">("manual");
  const [autoDelay, setAutoDelay] = useState<number>(3); // segundos
  const modeRef = useRef(mode);
  const autoDelayRef = useRef(autoDelay);
  useEffect(() => { modeRef.current = mode; }, [mode]);
  useEffect(() => { autoDelayRef.current = autoDelay; }, [autoDelay]);

  // Estado del avance automático
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // "playing" = audio sonando; "waiting" = audio terminó y esperando para pasar; "idle" = ninguno
  const phaseRef = useRef<"playing" | "waiting" | "idle">("idle");
  const queueRef = useRef<Animal[]>([]);
  useEffect(() => { queueRef.current = queue; }, [queue]);

  const clearAutoTimer = () => {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  };

  const playCelebracion = (kind: "nino" | "nina") => {
    stopAudio();
    setCelebrating(kind);
    const src = kind === "nino" ? bingoCampeonAudio : bingoCampeonaAudio;
    const a = new Audio(src);
    audioRef.current = a;
    a.onended = () => {
      setIsPlaying(false);
      setCelebrating(null);
    };
    a.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  const remaining = queue;

  const playAudio = () => {
    // Reanudar: si hay audio pausado, continuarlo. Si estamos en fase de espera
    // (auto, entre animales), reprogramar el avance.
    if (audioRef.current) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      return;
    }
    if (modeRef.current === "auto" && phaseRef.current === "waiting" && queueRef.current.length > 0) {
      clearAutoTimer();
      autoTimerRef.current = setTimeout(() => {
        autoTimerRef.current = null;
        siguienteAnimal();
      }, autoDelayRef.current * 1000);
      setIsPlaying(true);
    }
  };
  const pauseAudio = () => {
    audioRef.current?.pause();
    clearAutoTimer();
    setIsPlaying(false);
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.ontimeupdate = null;
      audioRef.current.onended = null;
      audioRef.current = null;
    }
    clearAutoTimer();
    phaseRef.current = "idle";
    setIsPlaying(false);
    setSongPlaying(false);
  };

  const iniciarBingo = () => {
    stopAudio();
    setCelebrating(null);
    setStarted(true);
    const newQueue = shuffle(conAudio);
    setQueue(newQueue);
    queueRef.current = newQueue;
    setCalled([]);
    setRevealedList([]);
    setCurrent(null);
    setRevealed(false);
    const a = new Audio(inicioAudio);
    audioRef.current = a;
    a.onended = () => {
      setIsPlaying(false);
      audioRef.current = null;
      if (modeRef.current === "auto" && queueRef.current.length > 0) {
        phaseRef.current = "waiting";
        setIsPlaying(true);
        autoTimerRef.current = setTimeout(() => {
          autoTimerRef.current = null;
          siguienteAnimal();
        }, autoDelayRef.current * 1000);
      }
    };
    a.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  const siguienteAnimal = () => {
    const q = queueRef.current;
    if (q.length === 0) return;
    stopAudio();
    const [pick, ...rest] = q;
    queueRef.current = rest;
    setQueue(rest);
    setCurrent(pick);
    setCalled((c) => [...c, pick]);
    setRevealed(false);
    if (pick.audio) {
      const a = new Audio(pick.audio);
      audioRef.current = a;
      phaseRef.current = "playing";
      setSongPlaying(true);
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
      a.onended = () => {
        setSongPlaying(false);
        audioRef.current = null;
        // Avance automático
        if (modeRef.current === "auto" && queueRef.current.length > 0) {
          phaseRef.current = "waiting";
          setIsPlaying(true);
          clearAutoTimer();
          autoTimerRef.current = setTimeout(() => {
            autoTimerRef.current = null;
            siguienteAnimal();
          }, autoDelayRef.current * 1000);
        } else {
          phaseRef.current = "idle";
          setIsPlaying(false);
        }
      };
      a.play().then(() => setIsPlaying(true)).catch(() => setSongPlaying(false));
    } else {
      setRevealed(true);
      setRevealedList((list) =>
        list.some((x) => x.id === pick.id) ? list : [...list, pick],
      );
    }
  };


  useEffect(() => stopAudio, []);

  // Señal global "app:stop-all" (cerrar app desde menú/licencia): detiene
  // todo el audio y los temporizadores del modo automático sin tocar
  // el resto de la lógica del bingo.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onStop = () => {
      stopAudio();
      setCelebrating(null);
      setConfirmAction(null);
    };
    window.addEventListener(STOP_ALL_EVENT, onStop);
    return () => window.removeEventListener(STOP_ALL_EVENT, onStop);
  }, []);

  return (
    <div
      className="w-screen overflow-hidden bg-cover bg-center bg-no-repeat flex flex-col"
      style={{
        backgroundImage: `url(${fondoBingo})`,
        backgroundColor: "#7ec8ee",
        height: "100dvh",
        maxHeight: "100dvh",
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
        paddingLeft: "env(safe-area-inset-left)",
        paddingRight: "env(safe-area-inset-right)",
      }}
    >
      {/* CABECERA: título + botones (~15-20%) */}
      <header className="flex-none px-3 pt-2 pb-2 flex flex-col items-center gap-2">
        <h1
          className="inline-block whitespace-nowrap font-black uppercase leading-none"
          style={{
            fontFamily: '"Fredoka", "Baloo 2", system-ui, sans-serif',
            fontSize: "clamp(1.8rem, 6vw, 4rem)",
            letterSpacing: "0.04em",
            WebkitTextStroke: "2.5px #ffffff",
            filter:
              "drop-shadow(2px 3px 0 rgba(109,40,217,0.85)) drop-shadow(0 4px 8px rgba(0,0,0,0.25))",
          }}
        >
          {"BINGO MUSICAL DE ANIMALES".split("").map((ch, i) => {
            const palette = [
              "#ef4444",
              "#f97316",
              "#facc15",
              "#22c55e",
              "#06b6d4",
              "#3b82f6",
              "#a855f7",
              "#ec4899",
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
        <div className="flex flex-wrap justify-center gap-2">
          <FunButton color="orange" icon="▶" onClick={() => setConfirmAction("iniciar")}>
            Iniciar Bingo
          </FunButton>
          <FunButton
            color="green"
            icon="🎲"
            onClick={siguienteAnimal}
            disabled={!started || remaining.length === 0 || songPlaying}
          >
            Siguiente
          </FunButton>
          <FunButton
            color="blue"
            icon={isPlaying ? "⏸" : "🎵"}
            onClick={isPlaying ? pauseAudio : playAudio}
            disabled={!started}
          >
            {isPlaying ? "Pausa" : "Play"}
          </FunButton>
          <FunButton color="pink" icon="♻️" onClick={() => setConfirmAction("reiniciar")}>
            Reiniciar
          </FunButton>
        </div>

      </header>


      {/* ZONA CENTRAL: panel principal (flex-1, ocupa todo el alto disponible) */}
      <main className="flex-1 min-h-0 w-full px-2 py-1 flex items-stretch justify-center">
        <div className="relative w-full max-w-3xl flex">
          {/* Botones laterales de celebración pegados al marco */}
          <div className="absolute left-full top-1/2 -translate-y-1/2 ml-1 sm:ml-2 z-40 flex flex-col gap-2">
            <FunButton color="blue" icon="🎉" onClick={() => playCelebracion("nino")} small>
              Bingo Niño
            </FunButton>
            <FunButton color="pink" icon="🎉" onClick={() => playCelebracion("nina")} small>
              Bingo Niña
            </FunButton>
          </div>
          <div
            className="relative rounded-[1.5rem] p-1.5 w-full flex"
            style={{
              background: "linear-gradient(180deg, #ffb84d 0%, #ff9a2e 100%)",
              boxShadow:
                "0 6px 0 rgba(194,65,12,0.5), 0 12px 24px rgba(0,0,0,0.25)",
            }}
          >
            <div
              className="relative rounded-[1.2rem] bg-gradient-to-b from-[#fff8d6] to-[#ffe9a8] p-2 sm:p-3 w-full flex flex-col"
              style={{
                outline: "2px dashed rgba(255,255,255,0.95)",
                outlineOffset: "-6px",
                boxShadow: "inset 0 0 0 2px rgba(234,88,12,0.25)",
              }}
            >
              <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-2">
                {celebrating ? (
                  <video
                    src={celebracionVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="min-h-0 max-h-full w-auto max-w-full rounded-3xl border-4 border-white object-contain shadow-xl"
                  />
                ) : current ? (
                  revealed ? (
                    <>
                      <img
                        src={current.img}
                        alt={current.nombre}
                        className="min-h-0 max-h-[75%] w-auto max-w-full rounded-3xl border-4 border-white object-contain shadow-xl animate-scale-in"
                      />
                      <p
                        className="font-black uppercase tracking-wide leading-none"
                        style={{
                          fontFamily: '"Baloo 2", system-ui, sans-serif',
                          fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                          color: "#fff",
                          textShadow:
                            "2px 2px 0 #6d28d9, -2px -2px 0 #6d28d9, 2px -2px 0 #6d28d9, -2px 2px 0 #6d28d9",
                        }}
                      >
                        {current.nombre}
                      </p>
                    </>
                  ) : (
                    <>
                      <img
                        src={interrogacionImg}
                        alt="¿Qué animal será?"
                        className="min-h-0 max-h-[75%] w-auto max-w-full object-contain drop-shadow-xl animate-pulse"
                      />
                      <p
                        className="text-center font-extrabold leading-tight"
                        style={{
                          fontFamily: '"Baloo 2", system-ui, sans-serif',
                          color: "#6d28d9",
                          fontSize: "clamp(0.9rem, 2vw, 1.4rem)",
                        }}
                      >
                        Escucha la canción...
                        <br />
                        <span style={{ fontSize: "clamp(1.1rem, 2.6vw, 1.8rem)" }}>
                          ¿QUÉ ANIMAL SERÁ?
                        </span>
                      </p>
                    </>
                  )
                ) : (
                  <>
                    <img
                      src={interrogacionImg}
                      alt="Bingo"
                      className="min-h-0 max-h-[75%] w-auto max-w-full object-contain drop-shadow-xl"
                    />
                    <p
                      className="text-center font-extrabold leading-tight"
                      style={{
                        fontFamily: '"Baloo 2", system-ui, sans-serif',
                        color: "#6d28d9",
                        fontSize: "clamp(0.9rem, 2vw, 1.4rem)",
                      }}
                    >
                      {started
                        ? "Pulsa “Siguiente” para sacar el primero"
                        : "Pulsa “Iniciar Bingo” para empezar"}
                    </p>
                  </>
                )}
              </div>

              {/* Contador */}
              <div className="flex-none mt-1 flex justify-center">
                <div
                  className="flex items-center gap-1 rounded-full border-b-2 border-purple-700 bg-gradient-to-b from-purple-400 to-purple-600 px-2.5 py-0.5 text-white font-extrabold shadow text-[11px] sm:text-xs"
                  style={{ textShadow: "1px 1px 0 rgba(0,0,0,0.3)" }}
                >
                  <span className="text-yellow-300 text-xs">⭐</span>
                  {called.length} / {conAudio.length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* HISTORIAL: zona inferior fija (~20%) con scroll interno */}
      <section
        className="flex-none w-full px-3 pb-2 pt-1"
        style={{ height: "30vh", minHeight: "130px" }}
      >
        <div className="h-full mx-auto max-w-6xl rounded-2xl bg-white/30 backdrop-blur-sm border-2 border-white/60 p-2 overflow-y-auto">
          {revealedList.length === 0 ? (
            <p
              className="h-full flex items-center justify-center text-center font-extrabold text-white text-sm sm:text-base"
              style={{
                fontFamily: '"Baloo 2", system-ui, sans-serif',
                textShadow:
                  "1.5px 1.5px 0 #6d28d9, -1.5px -1.5px 0 #6d28d9, 1.5px -1.5px 0 #6d28d9, -1.5px 1.5px 0 #6d28d9",
              }}
            >
              Los animales cantados aparecerán aquí
            </p>
          ) : (
            <div className="flex flex-wrap justify-center gap-1.5">
              {revealedList.map((a) => (
                <div
                  key={a.id}
                  className="overflow-hidden rounded-xl border-2 border-orange-400 bg-white text-center shadow"
                  style={{ width: "clamp(44px, 6vw, 70px)" }}
                >
                  <img
                    src={a.img}
                    alt={a.nombre}
                    className="aspect-square w-full object-cover"
                  />
                  <p
                    className="leading-tight font-extrabold text-purple-700 uppercase"
                    style={{
                      fontFamily: '"Baloo 2", system-ui, sans-serif',
                      fontSize: "clamp(8px, 1vw, 11px)",
                    }}
                  >
                    {a.nombre}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>




      {/* Diálogo de confirmación infantil tipo bocadillo */}
      {confirmAction !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setConfirmAction(null)}
          />
          <div
            className="relative z-10 mx-4 max-w-sm w-full text-center"
            style={{
              filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.3))",
            }}
          >
            <div
              className="rounded-[2rem] border-[6px] border-white p-6"
              style={{
                background: "linear-gradient(180deg, #fff8d6 0%, #ffe9a8 100%)",
                boxShadow: "0 8px 0 rgba(194,65,12,0.4), inset 0 -4px 0 rgba(255,255,255,0.6)",
              }}
            >
              <h2
                className="font-black uppercase leading-none mb-3"
                style={{
                  fontFamily: '"Fredoka", "Baloo 2", system-ui, sans-serif',
                  fontSize: "clamp(1.4rem, 5vw, 2.2rem)",
                  color: "#6d28d9",
                  textShadow: "2px 2px 0 #fff, -2px -2px 0 #fff, 2px -2px 0 #fff, -2px 2px 0 #fff",
                }}
              >
                {confirmAction === "iniciar" && !started ? "¡A jugar!" : "¿Empezar de nuevo?"}
              </h2>
              <p
                className="font-extrabold leading-tight mb-4"
                style={{
                  fontFamily: '"Baloo 2", system-ui, sans-serif',
                  fontSize: "clamp(0.9rem, 3vw, 1.2rem)",
                  color: "#4a3b2a",
                }}
              >
                {confirmAction === "iniciar" && !started
                  ? "Elige el modo de juego para empezar:"
                  : "Se borrará todo el progreso actual y comenzarás una nueva partida. Elige el modo:"}
              </p>
              <p
                className="font-extrabold leading-tight mb-4"
                style={{
                  fontFamily: '"Baloo 2", system-ui, sans-serif',
                  fontSize: "clamp(0.9rem, 3vw, 1.2rem)",
                  color: "#4a3b2a",
                }}
              >
                {confirmAction === "iniciar"
                  ? "Elige el modo de juego para empezar:"
                  : "Se borrará todo el progreso. Elige el modo para la nueva partida:"}
              </p>

              {/* Selector de modo */}
              <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
                <span className="font-black uppercase text-purple-700 text-xs sm:text-sm tracking-wide">
                  ⚙️ Modo:
                </span>
                {(["manual", "auto"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className="rounded-full px-3 py-1 text-xs sm:text-sm font-extrabold uppercase transition-transform hover:-translate-y-0.5"
                    style={{
                      background: mode === m
                        ? "linear-gradient(180deg, #9be36b 0%, #3fa531 100%)"
                        : "linear-gradient(180deg, #e5e7eb 0%, #cbd5e1 100%)",
                      color: mode === m ? "#fff" : "#475569",
                      border: "3px solid #ffffff",
                      boxShadow: mode === m
                        ? "0 0 0 2px #166534, 0 3px 0 rgba(0,0,0,0.18)"
                        : "0 0 0 2px #94a3b8, 0 3px 0 rgba(0,0,0,0.15)",
                      textShadow: mode === m ? "1px 1px 0 rgba(0,0,0,0.3)" : "none",
                    }}
                  >
                    {m === "manual" ? "Manual" : "Automático"}
                  </button>
                ))}
              </div>

              {mode === "auto" && (
                <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
                  <span className="font-black uppercase text-purple-700 text-xs sm:text-sm tracking-wide">
                    ⏱ Espera:
                  </span>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      onClick={() => setAutoDelay(s)}
                      className="rounded-full w-8 h-8 text-xs font-extrabold transition-transform hover:-translate-y-0.5"
                      style={{
                        background: autoDelay === s
                          ? "linear-gradient(180deg, #7fd0ff 0%, #2b8ee0 100%)"
                          : "linear-gradient(180deg, #f1f5f9 0%, #e2e8f0 100%)",
                        color: autoDelay === s ? "#fff" : "#475569",
                        border: "2px solid #ffffff",
                        boxShadow: autoDelay === s
                          ? "0 0 0 2px #1d4ed8, 0 3px 0 rgba(0,0,0,0.18)"
                          : "0 0 0 2px #94a3b8, 0 2px 0 rgba(0,0,0,0.15)",
                        textShadow: autoDelay === s ? "1px 1px 0 rgba(0,0,0,0.3)" : "none",
                      }}
                    >
                      {s}s
                    </button>
                  ))}
                </div>
              )}

              <div className="flex justify-center gap-3">
                <button
                  onClick={() => setConfirmAction(null)}
                  className="rounded-full px-5 py-2 font-extrabold uppercase text-white transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
                  style={{
                    fontFamily: '"Baloo 2", system-ui, sans-serif',
                    fontSize: "clamp(0.85rem, 2.5vw, 1.1rem)",
                    background: "linear-gradient(180deg, #a0a0a0 0%, #737373 100%)",
                    border: "4px solid #ffffff",
                    boxShadow: "0 0 0 3px #525252, 0 5px 0 rgba(0,0,0,0.2)",
                    textShadow: "1px 1px 0 rgba(0,0,0,0.3)",
                  }}
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    // Tanto Iniciar como Reiniciar arrancan una partida nueva con el modo elegido.
                    iniciarBingo();
                    setConfirmAction(null);
                  }}
                  className="rounded-full px-5 py-2 font-extrabold uppercase text-white transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
                  style={{
                    fontFamily: '"Baloo 2", system-ui, sans-serif',
                    fontSize: "clamp(0.85rem, 2.5vw, 1.1rem)",
                    background: "linear-gradient(180deg, #9be36b 0%, #3fa531 100%)",
                    border: "4px solid #ffffff",
                    boxShadow: "0 0 0 3px #166534, 0 5px 0 rgba(0,0,0,0.2)",
                    textShadow: "1px 1px 0 rgba(0,0,0,0.3)",
                  }}
                >
                  ¡Comenzar!
                </button>
              </div>
            </div>
            {/* Colita del bocadillo */}
            <div
              className="mx-auto -mt-1"
              style={{
                width: 0,
                height: 0,
                borderLeft: "16px solid transparent",
                borderRight: "16px solid transparent",
                borderTop: "20px solid #ffe9a8",
                filter: "drop-shadow(0 4px 0 rgba(194,65,12,0.4))",
              }}
            />
            <div
              className="mx-auto -mt-[22px]"
              style={{
                width: 0,
                height: 0,
                borderLeft: "16px solid transparent",
                borderRight: "16px solid transparent",
                borderTop: "20px solid #fff8d6",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}


// Export to silence unused warning when Button is not used elsewhere
void Button;
