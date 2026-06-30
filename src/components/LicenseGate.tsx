import { useEffect, useState, type ReactNode } from "react";

import { useLicense } from "@/lib/license/useLicense";

/**
 * Pantalla de activación.
 *
 * Sólo se encarga de la UI: toda la lógica (validación, persistencia,
 * heartbeat) vive en `src/lib/license/*`. Así el sistema queda
 * completamente desacoplado del Bingo Musical y resulta trivial
 * sustituir el provider por uno con servidor real.
 */
export function LicenseGate({ children }: { children: ReactNode }) {
  const { isActive, validate } = useLicense();
  const [key, setKey] = useState("");
  const [online, setOnline] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  if (isActive) return <>{children}</>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!online) {
      setError(
        "Se necesita Internet para validar la licencia al iniciar la aplicación.",
      );
      return;
    }
    setLoading(true);
    try {
      const result = await validate(key);
      if (!result.ok) {
        setError(
          result.reason === "offline"
            ? "Se necesita Internet para validar la licencia al iniciar la aplicación."
            : result.reason === "server_error"
              ? "No se ha podido contactar con el servidor de licencias."
              : "Clave no válida. Inténtalo de nuevo.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-6 px-8 text-center"
      style={{
        background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
        color: "#fff",
        fontFamily: '"Baloo 2", system-ui, sans-serif',
      }}
    >
      <div className="text-7xl">🎵</div>
      <h1 className="text-3xl font-black uppercase tracking-wide">
        Bingo Musical de Animales
      </h1>
      <p className="max-w-md text-base opacity-80">
        Introduce tu clave de activación para empezar.
      </p>

      {!online && (
        <p className="max-w-md rounded-xl bg-red-500/20 px-4 py-3 text-sm font-bold">
          Se necesita Internet para validar la licencia al iniciar la aplicación.
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-4"
      >
        <input
          type="text"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Clave de activación"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          className="rounded-xl border-2 border-white/30 bg-white/10 px-4 py-3 text-center text-lg font-bold uppercase tracking-widest text-white placeholder:text-white/40 focus:border-white focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !key.trim()}
          className="rounded-xl bg-emerald-500 px-6 py-4 text-xl font-black uppercase text-white shadow-lg transition active:scale-95 disabled:opacity-40"
        >
          {loading ? "Validando…" : "Activar"}
        </button>
        {error && <p className="text-sm font-bold text-red-300">{error}</p>}
      </form>

      <p className="mt-4 text-xs opacity-60">
        La validación se mantiene mientras la app esté abierta. Al cerrarla, se
        pedirá de nuevo al abrir.
      </p>
    </div>
  );
}
