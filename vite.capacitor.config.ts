/**
 * Vite config dedicada al empaquetado SPA para la APK (Capacitor).
 *
 * No usa el plugin de TanStack Start (sin SSR, sin server functions).
 * Genera una build estática en `dist/` con `index.html` apto para
 * `npx cap sync android`.
 *
 * Uso:
 *   npm run build:android
 *   npx cap sync android
 *   npx cap open android
 *
 * La build web normal (`npm run build`) sigue intacta y usa
 * `vite.config.ts` con TanStack Start.
 */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";

export default defineConfig({
  configFile: false,
  plugins: [
    TanStackRouterVite({
      target: "react",
      autoCodeSplitting: false,
      routesDirectory: "src/routes",
      generatedRouteTree: "src/routeTree.gen.ts",
    }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2020",
    assetsInlineLimit: 0,
  },
  base: "./",
} as any);
