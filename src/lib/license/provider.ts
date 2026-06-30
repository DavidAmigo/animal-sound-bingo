/**
 * Provider de licencias.
 *
 * Implementación provisional: acepta la clave de demostración
 * `DEMO-2026` o, si hay endpoint configurado en `VITE_LICENSE_ENDPOINT`,
 * delega en él. Cuando exista el servidor real basta con sustituir
 * `RemoteLicenseProvider` o cambiar el `defaultProvider` exportado.
 */

import type {
  HeartbeatResult,
  LicenseProvider,
  LicenseSession,
  ValidateResult,
} from "./types";

const DEMO_KEY = "DEMO-2026";

const ENDPOINT =
  (typeof import.meta !== "undefined" &&
    (import.meta as { env?: Record<string, string> }).env
      ?.VITE_LICENSE_ENDPOINT) ||
  "";

function isOnline(): boolean {
  if (typeof navigator === "undefined") return true;
  return navigator.onLine;
}

function newSessionId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `local-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** Provider provisional sin servidor. */
export class DemoLicenseProvider implements LicenseProvider {
  readonly name = "demo";

  async validate(key: string): Promise<ValidateResult> {
    if (!isOnline()) return { ok: false, reason: "offline" };
    const clean = key.trim().toUpperCase();
    const valid = clean === DEMO_KEY || clean.length >= 4;
    if (!valid) return { ok: false, reason: "invalid" };
    return {
      ok: true,
      session: {
        key: clean,
        sessionId: newSessionId(),
        activatedAt: new Date().toISOString(),
      },
    };
  }

  async heartbeat(_session: LicenseSession): Promise<HeartbeatResult> {
    // Sin servidor: el latido siempre se considera exitoso.
    return { ok: true };
  }

  async end(_session: LicenseSession): Promise<void> {
    // Sin servidor: nada que hacer.
  }
}

/** Provider con endpoint remoto. Estructura lista para el servidor real. */
export class RemoteLicenseProvider implements LicenseProvider {
  readonly name = "remote";

  constructor(private readonly endpoint: string) {}

  private async post<T>(path: string, body: unknown): Promise<T | null> {
    try {
      const res = await fetch(`${this.endpoint}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) return null;
      return (await res.json()) as T;
    } catch {
      return null;
    }
  }

  async validate(key: string): Promise<ValidateResult> {
    if (!isOnline()) return { ok: false, reason: "offline" };
    const data = await this.post<{
      valid: boolean;
      sessionId?: string;
    }>("/validate", { key });
    if (!data) return { ok: false, reason: "server_error" };
    if (!data.valid || !data.sessionId) return { ok: false, reason: "invalid" };
    return {
      ok: true,
      session: {
        key: key.trim(),
        sessionId: data.sessionId,
        activatedAt: new Date().toISOString(),
      },
    };
  }

  async heartbeat(session: LicenseSession): Promise<HeartbeatResult> {
    if (!isOnline()) return { ok: false, reason: "offline" };
    const data = await this.post<{ alive: boolean }>("/heartbeat", {
      sessionId: session.sessionId,
    });
    if (!data) return { ok: false, reason: "server_error" };
    if (!data.alive) return { ok: false, reason: "expired" };
    return { ok: true };
  }

  async end(session: LicenseSession): Promise<void> {
    await this.post("/end", { sessionId: session.sessionId });
  }
}

/**
 * Provider activo. Cambia esta línea cuando el servidor real esté listo:
 *
 *   export const defaultProvider = new RemoteLicenseProvider("https://...");
 */
export const defaultProvider: LicenseProvider = ENDPOINT
  ? new RemoteLicenseProvider(ENDPOINT)
  : new DemoLicenseProvider();

/** Intervalo entre latidos (5 minutos). */
export const HEARTBEAT_INTERVAL_MS = 5 * 60 * 1000;
