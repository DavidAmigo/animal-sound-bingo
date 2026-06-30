import { useEffect, useState, type ReactNode } from "react";

import { useLicense } from "@/lib/license/useLicense";

/**
 * Pantalla de activación.
 *
 * Sólo se encarga de la UI: toda la lógica (validación, persistencia,
 * heartbeat) vive en `src/lib/license/*`.
 *
 * Nota Android/Capacitor: el input se mantiene como un <input> HTML nativo
 * sin overlays, sin transformaciones CSS y sin handlers que hagan
 * preventDefault sobre touch/pointer/keydown/input. Esto evita el bug del
 * WebView de Android en el que el teclado aparece pero no se introduce
 * texto en el campo.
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

  const doValidate = async (rawKey: string) => {
    setError(null);
    if (!online) {
      setError(
        "Se necesita Internet para validar la licencia al iniciar la aplicación.",
      );
      return;
    }
    setLoading(true);
    try {
      const result = await validate(rawKey);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void doValidate(key);
  };

  const handleDemo = () => {
    setKey("DEMO-2026");
    void doValidate("DEMO-2026");
  };

  const canSubmit = key.trim().length > 0 && !loading;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        padding: 24,
        textAlign: "center",
        background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
        color: "#fff",
        fontFamily: '"Baloo 2", system-ui, sans-serif',
        overflowY: "auto",
      }}
    >
      <div style={{ fontSize: 56 }}>🎵</div>
      <h1
        style={{
          fontSize: 26,
          fontWeight: 900,
          textTransform: "uppercase",
          letterSpacing: 1,
          margin: 0,
        }}
      >
        Bingo Musical de Animales
      </h1>
      <p style={{ maxWidth: 420, fontSize: 15, opacity: 0.8, margin: 0 }}>
        Introduce tu clave de activación para empezar.
      </p>

      {!online && (
        <p
          style={{
            maxWidth: 420,
            borderRadius: 12,
            background: "rgba(239,68,68,0.2)",
            padding: "10px 14px",
            fontSize: 13,
            fontWeight: 700,
            margin: 0,
          }}
        >
          Se necesita Internet para validar la licencia al iniciar la aplicación.
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          width: "100%",
          maxWidth: 360,
        }}
      >
        <input
          id="license-key"
          name="license-key"
          type="text"
          inputMode="text"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="characters"
          spellCheck={false}
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Clave de activación"
          disabled={loading}
          style={{
            width: "100%",
            borderRadius: 12,
            border: "2px solid rgba(255,255,255,0.3)",
            background: "rgba(255,255,255,0.1)",
            color: "#fff",
            padding: "14px 16px",
            fontSize: 18,
            fontWeight: 700,
            textAlign: "center",
            letterSpacing: 2,
            textTransform: "uppercase",
            outline: "none",
            WebkitUserSelect: "text",
            userSelect: "text",
            WebkitTouchCallout: "default",
            touchAction: "manipulation",
          }}
        />
        <button
          type="submit"
          disabled={!canSubmit}
          style={{
            borderRadius: 12,
            background: canSubmit ? "#10b981" : "rgba(16,185,129,0.4)",
            color: "#fff",
            padding: "14px 20px",
            fontSize: 18,
            fontWeight: 900,
            textTransform: "uppercase",
            border: "none",
            cursor: canSubmit ? "pointer" : "not-allowed",
          }}
        >
          {loading ? "Validando…" : "Activar"}
        </button>
        <button
          type="button"
          onClick={handleDemo}
          disabled={loading}
          style={{
            borderRadius: 10,
            background: "transparent",
            color: "#fff",
            padding: "8px 12px",
            fontSize: 13,
            fontWeight: 700,
            border: "1px solid rgba(255,255,255,0.3)",
            cursor: "pointer",
          }}
        >
          Usar demo (DEMO-2026)
        </button>
        {error && (
          <p
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: "#fca5a5",
              margin: 0,
            }}
          >
            {error}
          </p>
        )}
      </form>

      <p style={{ marginTop: 8, fontSize: 11, opacity: 0.6 }}>
        La validación se mantiene mientras la app esté abierta. Al cerrarla, se
        pedirá de nuevo al abrir.
      </p>
    </div>
  );
}
