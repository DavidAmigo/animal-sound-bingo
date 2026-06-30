/**
 * Control de la aplicación: parar todo el audio y cerrar la app
 * cuando se ejecuta dentro de Capacitor Android.
 *
 * Está desacoplado del bingo: dispara un evento global
 * `app:stop-all` que cualquier pantalla puede escuchar para detener
 * audios, temporizadores, etc. Después intenta cerrar la app con
 * `@capacitor/app`. Si no está en Capacitor, sólo deja todo parado.
 */

export const STOP_ALL_EVENT = "app:stop-all";

/** Dispara la señal global para que todas las pantallas detengan audio/timers. */
export function stopEverything() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(STOP_ALL_EVENT));
}

/** Cierra la aplicación. En navegador, sólo detiene todo. */
export async function closeApp() {
  stopEverything();
  // Pequeño margen para que los listeners detengan los audios.
  await new Promise((r) => setTimeout(r, 50));
  try {
    const mod = await import("@capacitor/app");
    await mod.App.exitApp();
  } catch {
    // Fuera de Capacitor (web): intentar cerrar la ventana.
    try {
      window.close();
    } catch {
      /* noop */
    }
  }
}
