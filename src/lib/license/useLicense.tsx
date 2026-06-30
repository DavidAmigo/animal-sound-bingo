/**
 * Contexto y hook React para la gestión de licencias.
 *
 * - `LicenseProvider` mantiene la sesión activa.
 * - `useLicense()` expone el estado y las acciones (validar, cambiar
 *   licencia) al resto de la aplicación SIN acoplarse al juego.
 * - El heartbeat se lanza automáticamente al validarse y se detiene al
 *   cerrar sesión o al desmontar la app.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  defaultProvider,
  HEARTBEAT_INTERVAL_MS,
} from "./provider";
import { clearSession, loadSession, saveSession } from "./session";
import type { LicenseSession, ValidateResult } from "./types";

interface LicenseContextValue {
  session: LicenseSession | null;
  isActive: boolean;
  validate: (key: string) => Promise<ValidateResult>;
  /** Cierra la sesión actual y vuelve a la pantalla de activación. */
  changeLicense: () => Promise<void>;
}

const LicenseContext = createContext<LicenseContextValue | null>(null);

export function LicenseProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<LicenseSession | null>(null);
  const heartbeatRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Restaurar sesión al montar.
  useEffect(() => {
    setSession(loadSession());
  }, []);

  // Heartbeat mientras haya sesión activa.
  useEffect(() => {
    if (!session) return;
    const tick = async () => {
      const result = await defaultProvider.heartbeat(session);
      if (!result.ok && result.reason === "expired") {
        clearSession();
        setSession(null);
      }
    };
    heartbeatRef.current = setInterval(tick, HEARTBEAT_INTERVAL_MS);
    return () => {
      if (heartbeatRef.current) clearInterval(heartbeatRef.current);
      heartbeatRef.current = null;
    };
  }, [session]);

  // Notificar al servidor al cerrar la pestaña/app.
  useEffect(() => {
    if (!session) return;
    const onUnload = () => {
      void defaultProvider.end(session);
      clearSession();
    };
    window.addEventListener("pagehide", onUnload);
    window.addEventListener("beforeunload", onUnload);
    return () => {
      window.removeEventListener("pagehide", onUnload);
      window.removeEventListener("beforeunload", onUnload);
    };
  }, [session]);

  const validate = useCallback(async (key: string) => {
    const result = await defaultProvider.validate(key);
    if (result.ok) {
      saveSession(result.session);
      setSession(result.session);
    }
    return result;
  }, []);

  const changeLicense = useCallback(async () => {
    if (session) {
      try {
        await defaultProvider.end(session);
      } catch {
        /* best-effort */
      }
    }
    clearSession();
    setSession(null);
  }, [session]);

  const value = useMemo<LicenseContextValue>(
    () => ({
      session,
      isActive: Boolean(session),
      validate,
      changeLicense,
    }),
    [session, validate, changeLicense],
  );

  return (
    <LicenseContext.Provider value={value}>{children}</LicenseContext.Provider>
  );
}

export function useLicense(): LicenseContextValue {
  const ctx = useContext(LicenseContext);
  if (!ctx) {
    throw new Error("useLicense debe usarse dentro de <LicenseProvider>");
  }
  return ctx;
}
