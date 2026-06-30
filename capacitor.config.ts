import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Capacitor config — primera APK de prueba.
 *
 * Esta versión NO empaqueta la web dentro del APK: el WebView carga
 * directamente la versión publicada en Lovable, que ya tiene el bingo
 * funcionando. Por eso requiere conexión a Internet.
 *
 * Cuando queramos una APK offline, sustituiremos `server.url` por un
 * build estático y apuntaremos `webDir` a esa carpeta.
 */
const config: CapacitorConfig = {
  appId: "com.amivida.bingomusical",
  appName: "Bingo Musical de Animales",
  // Carpeta mínima requerida por Capacitor aunque usemos server.url.
  webDir: "capacitor-web",
  server: {
    url: "https://animal-sound-bingo.lovable.app",
    cleartext: false,
    androidScheme: "https",
  },
  android: {
    allowMixedContent: false,
    backgroundColor: "#000000",
  },
};

export default config;
