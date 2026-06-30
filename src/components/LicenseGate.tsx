import { useEffect, useState, type ReactNode } from "react";

/**
 * Pantalla de activación de licencia.
 *
 * - Al abrir la app pide una clave.
 * - Valida online contra un endpoint (provisional).
 * - Si la validación es correcta, guarda el estado SOLO en memoria
 *   de sesión (sessionStorage) y permite jugar offline el resto de
 *   la sesión.
 * - Al cerrar la app y volver a abrirla, vuelve a pedir validación.
 *
 * El endpoint real se puede configurar más adelante. De momento se
 * acepta cualquier clave no vacía cuando hay conexión, o la clave
 * de demostración "DEMO-2026" sin necesidad de servidor.
 */

const SESSION_KEY = "bingo-license-validated";
const DEMO_KEY = "DEMO-2026";
// Endpoint provisional: cuando esté listo el backend real, sustituir.
const VALIDATION_ENDPOINT =
  (typeof import.meta !== "undefined" &&
    (import.meta as { env?: Record<string, string> }).env
    ?.VITE_LICENSE_ENDPOINT) ||
  "";

async function validateOnline(key: string): Promise<boolean> {
  if (key.trim().toUpperCase() === DEMO_KEY) return true;
  if (!VALIDATION_ENDPOINT) {
    // Validación provisional: cualquier clave no vacía sirve.
    return key.trim().length >= 4;
  }
  try {
    const res = await fetch(VALIDATION_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { valid?: boolean };
    return Boolean(data.valid);
  } catch {
    return false;
  }
}

export function LicenseGate({ children }: { children: ReactNode }) {
  const [validated, setValidated] = useState(false);
  const [key, setKey] = useState("");
  const [online, setOnline] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(SESSION_KEY) === "1") {
      setValidated(true);
    }
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  if (validated) return <>{children}</>;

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
      const ok = await validateOnline(key);
      if (ok) {
        sessionStorage.setItem(SESSION_KEY, "1");
        setValidated(true);
      } else {
        setError("Clave no válida. Inténtalo de nuevo.");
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
          Se necesita Internet para validar la licencia al iniciar la
          aplicación.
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
        {error && (
          <p className="text-sm font-bold text-red-300">{error}</p>
        )}
      </form>

      <p className="mt-4 text-xs opacity-60">
        La validación se mantiene mientras la app esté abierta. Al
        cerrarla, se pedirá de nuevo al abrir.
      </p>
    </div>
  );
}
