import { useEffect, useState } from "react";

export function OrientationGate() {
  const [portrait, setPortrait] = useState(false);

  useEffect(() => {
    const check = () => setPortrait(window.innerHeight > window.innerWidth);
    check();
    window.addEventListener("resize", check);
    window.addEventListener("orientationchange", check);
    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", check);
    };
  }, []);

  if (!portrait) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-6 px-8 text-center"
      style={{
        background: "linear-gradient(180deg, #6d28d9 0%, #2563eb 100%)",
        color: "#fff",
        fontFamily: '"Baloo 2", system-ui, sans-serif',
      }}
    >
      <div className="text-7xl animate-bounce">📱↩️</div>
      <h2 className="text-3xl font-black uppercase tracking-wide">
        ¡Gira el dispositivo!
      </h2>
      <p className="text-lg font-bold opacity-90">
        Este juego se ve mejor en horizontal.
      </p>
    </div>
  );
}
