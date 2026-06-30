/**
 * Persistencia de la sesión de licencia.
 *
 * Se usa `sessionStorage` a propósito: al cerrar la aplicación la
 * validación desaparece y la próxima vez que se abra se vuelve a pedir
 * la clave. Si la app se cierra de forma inesperada, el servidor
 * liberará la licencia cuando deje de recibir el heartbeat.
 */

import type { LicenseSession } from "./types";

const STORAGE_KEY = "bingo-license-session";

export function loadSession(): LicenseSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as LicenseSession;
  } catch {
    return null;
  }
}

export function saveSession(session: LicenseSession) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(STORAGE_KEY);
}
