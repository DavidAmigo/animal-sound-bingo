import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Capacitor config — APK autónoma.
 *
 * La app se empaqueta con todos los audios, imágenes y datos. El
 * WebView carga el build local (carpeta `dist`). Internet solo se
 * usa al iniciar para validar la licencia.
 *
 * Para generar el contenido local antes de `npx cap sync android`:
 *   npm run build
 *
 * El build de TanStack Start genera `dist/` con los assets del cliente.
 * Si tu build emite los archivos del cliente en otra carpeta
 * (por ejemplo `dist/client`), ajusta `webDir` en consecuencia.
 */
const config: CapacitorConfig = {
  appId: "com.amivida.bingomusical",
  appName: "Bingo Musical de Animales",
  // Carpeta generada por `npm run build:android` (vite.capacitor.config.ts).
  // Contiene index.html + todos los assets locales (audios, imágenes).
  webDir: "dist",
  android: {
    allowMixedContent: false,
    backgroundColor: "#000000",
  },
};

export default config;
