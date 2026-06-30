/**
 * Tipos compartidos del sistema de licencias.
 *
 * Toda la gestión de licencias está desacoplada de la lógica del Bingo
 * Musical. Para sustituir la validación provisional por un servidor
 * real basta con implementar otro `LicenseProvider` y registrarlo en
 * `src/lib/license/provider.ts`.
 */

export interface LicenseSession {
  /** Clave introducida por el usuario. */
  key: string;
  /** Identificador devuelto por el servidor (o local en modo demo). */
  sessionId: string;
  /** Fecha ISO en la que se activó. */
  activatedAt: string;
}

export type ValidateResult =
  | { ok: true; session: LicenseSession }
  | { ok: false; reason: "invalid" | "offline" | "server_error" };

export type HeartbeatResult =
  | { ok: true }
  | { ok: false; reason: "offline" | "expired" | "server_error" };

export interface LicenseProvider {
  /** Nombre legible (útil para diagnóstico). */
  readonly name: string;
  /** Valida una clave online. */
  validate(key: string): Promise<ValidateResult>;
  /** Señal periódica al servidor para mantener la sesión viva. */
  heartbeat(session: LicenseSession): Promise<HeartbeatResult>;
  /** Notifica al servidor que la sesión termina. Best-effort. */
  end(session: LicenseSession): Promise<void>;
}
