import { useEffect, useRef, useState, type ReactNode } from "react";

import { useLicense } from "@/lib/license/useLicense";
import { closeApp } from "@/lib/platform/app-control";

/**
 * Pantalla de activación.
 *
 * Sólo se encarga de la UI: toda la lógica (validación, persistencia,
 * heartbeat) vive en `src/lib/license/*`.
 *
 * Notas sobre Android/Capacitor WebView:
 * - El input es uncontrolled (ref + defaultValue) para evitar el bug
 *   del WebView de Android en el que `value` controlado + setState en
 *   cada keystroke hace que el teclado IME no escriba en el campo.
 * - No usamos `disabled` mientras valida: solo desactivamos el botón
 *   "Activar". El campo y el botón "Usar demo" siempre responden.
 * - Ningún handler hace preventDefault sobre keydown/input/touch/pointer/paste.
 */
export function LicenseGate({ children }: { children: ReactNode }) {
  const { isActive, validate } = useLicense();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [online, setOnline] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasText, setHasText] = useState(false);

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
    if (!rawKey || !rawKey.trim()) {
      setError("Introduce una clave de activación.");
      return;
    }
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
    } catch {
      setError("Error inesperado al validar. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void doValidate(inputRef.current?.value ?? "");
  };

  const handleDemo = () => {
    // Demo siempre disponible: rellena el campo y valida, incluso si
    // el estado de carga/error está en otro estado.
    setError(null);
    setLoading(false);
    if (inputRef.current) inputRef.current.value = "DEMO-2026";
    setHasText(true);
    void doValidate("DEMO-2026");
  };

  const canSubmit = hasText && !loading;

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
        gap: 18,
        padding:
          "max(16px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) max(16px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left))",
        textAlign: "center",
        background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
        color: "#fff",
        fontFamily: '"Baloo 2", system-ui, sans-serif',
        overflowY: "auto",
      }}
    >
      <div style={{ fontSize: 48 }}>🎵</div>
      <h1
        style={{
          fontSize: 24,
          fontWeight: 900,
          textTransform: "uppercase",
          letterSpacing: 1,
          margin: 0,
        }}
      >
        Bingo Musical de Animales
      </h1>
      <p style={{ maxWidth: 420, fontSize: 14, opacity: 0.8, margin: 0 }}>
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
          ref={inputRef}
          id="license-key"
          name="license-key"
          type="text"
          inputMode="text"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="characters"
          spellCheck={false}
          defaultValue=""
          onInput={(e) => setHasText(e.currentTarget.value.trim().length > 0)}
          placeholder="Clave de activación"
          style={{
            width: "100%",
            borderRadius: 12,
            border: "2px solid rgba(255,255,255,0.5)",
            background: "#ffffff",
            color: "#0f172a",
            padding: "14px 16px",
            fontSize: 18,
            fontWeight: 700,
            textAlign: "center",
            letterSpacing: 2,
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

      <button
        type="button"
        onClick={() => void closeApp()}
        style={{
          marginTop: 4,
          borderRadius: 10,
          background: "rgba(239,68,68,0.85)",
          color: "#fff",
          padding: "10px 18px",
          fontSize: 14,
          fontWeight: 800,
          textTransform: "uppercase",
          border: "none",
          cursor: "pointer",
        }}
      >
        Cerrar app
      </button>

      <p style={{ marginTop: 4, fontSize: 11, opacity: 0.6 }}>
        La validación se mantiene mientras la app esté abierta. Al cerrarla, se
        pedirá de nuevo al abrir.
      </p>
    </div>
  );
}
