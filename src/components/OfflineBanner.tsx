import { useEffect, useState } from "react";

/**
 * Muestra un aviso a pantalla completa si el dispositivo pierde la
 * conexión a Internet. Esta primera versión del APK necesita Internet
 * para cargar audios e imágenes.
 */
export function OfflineBanner() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    if (typeof navigator === "undefined") return;
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  if (online) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-6 px-8 text-center"
      style={{
        background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
        color: "#fff",
        fontFamily: '"Baloo 2", system-ui, sans-serif',
      }}
    >
      <div className="text-7xl">📡</div>
      <h2 className="text-3xl font-black uppercase tracking-wide">
        Sin conexión
      </h2>
      <p className="max-w-md text-lg font-bold opacity-90">
        Se necesita conexión a Internet para usar esta versión de prueba.
      </p>
      <p className="text-sm opacity-70">
        Conéctate a Wi-Fi o datos móviles y vuelve a intentarlo.
      </p>
    </div>
  );
}
