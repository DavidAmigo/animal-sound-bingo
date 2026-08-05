import { useEffect, useState, type ReactNode } from "react";
import fondoBingo from "@/assets/fondo-bingo.png";

// Escenario fijo del juego (SAFE AREA). Toda la interfaz vive dentro de
// estas dimensiones lógicas y se escala uniformemente con transform: scale(),
// por lo que el juego se ve exactamente igual en cualquier dispositivo.
export const STAGE_W = 1280;
export const STAGE_H = 720;

// Fondo panorámico (1920×815) expresado en unidades de escenario.
// Es más ancho que el escenario: cada dispositivo muestra una "ventana"
// distinta del mismo fondo (más laterales en pantallas panorámicas),
// mientras la zona de juego permanece siempre fija y centrada.
const BG_W = 1900;
const BG_H = 806;

export function GameStage({ children }: { children: ReactNode }) {
  const [layout, setLayout] = useState({ scale: 1, bgScale: 1 });

  useEffect(() => {
    const update = () => {
      // Escala uniforme del escenario (la UI nunca se deforma)
      const scale = Math.min(
        window.innerWidth / STAGE_W,
        window.innerHeight / STAGE_H,
      );
      // Zona visible real medida en unidades de escenario
      const visW = window.innerWidth / scale;
      const visH = window.innerHeight / scale;
      // El fondo cubre exactamente la zona visible (object-cover del fondo):
      // - En 16:9 se ve la franja central (equivalente a la imagen original).
      // - En pantallas más panorámicas (20:9, 21:9) se ven más laterales.
      // - En pantallas más altas (4:3) se ven menos laterales, sin huecos.
      const bgScale = Math.max(visW / BG_W, visH / BG_H);
      setLayout({ scale, bgScale });
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{ backgroundColor: "#7ec8ee" }}
    >
      {/* Capa base difuminada: seguridad ante redondeos en relaciones extremas */}
      <img
        src={fondoBingo}
        alt=""
        aria-hidden
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
        style={{ filter: "blur(42px) saturate(1.15)", transform: "scale(1.2)" }}
      />

      {/* Escenario 1280×720 escalado uniformemente y centrado */}
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `translate(-50%, -50%) scale(${layout.scale})`,
        }}
      >
        {/* Fondo panorámico nítido, centrado y escalado para cubrir lo visible */}
        <img
          src={fondoBingo}
          alt=""
          aria-hidden
          draggable={false}
          className="absolute left-1/2 top-1/2 max-w-none select-none pointer-events-none"
          style={{
            width: BG_W * layout.bgScale,
            height: BG_H * layout.bgScale,
            transform: "translate(-50%, -50%)",
          }}
        />

        {/* Safe area: todo el contenido interactivo del juego */}
        <div className="absolute inset-0 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
