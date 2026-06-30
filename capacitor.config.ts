import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Capacitor config — APK autónoma.
 *
 * La app se empaqueta con todos los audios, imágenes y datos. El
 * WebView carga el build local (carpeta `dist`). Internet solo se
 * usa al iniciar para validar la licencia.
 *
 * Build:
 *   npm run build:android
 *   npx cap sync android
 */
const config: CapacitorConfig = {
  appId: "com.amivida.bingomusical",
  appName: "Bingo Musical de Animales",
  webDir: "dist",
  android: {
    allowMixedContent: false,
    backgroundColor: "#000000",
  },
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: "DARK",
      backgroundColor: "#00000000",
    },
  },
};

export default config;
