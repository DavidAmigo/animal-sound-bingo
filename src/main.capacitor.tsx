/**
 * Entry SPA para la APK Android (Capacitor).
 *
 * No usa SSR ni server functions: monta el router de TanStack con
 * historial en memoria y arranca directamente en "/". Todos los
 * recursos (audios, imágenes) se empaquetan como assets locales.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  RouterProvider,
  createRouter,
  createMemoryHistory,
} from "@tanstack/react-router";

import "./styles.css";
import { routeTree } from "./routeTree.gen";

// Pantalla completa inmersiva en Android (oculta barras de estado/navegación).
// Si no se ejecuta en Capacitor (web), el import falla silenciosamente.
(async () => {
  try {
    const { StatusBar } = await import("@capacitor/status-bar");
    await StatusBar.hide();
  } catch {
    /* no estamos en Capacitor */
  }
})();

const queryClient = new QueryClient();

const router = createRouter({
  routeTree,
  context: { queryClient },
  history: createMemoryHistory({ initialEntries: ["/"] }),
  defaultPreload: false,
  scrollRestoration: true,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const container = document.getElementById("root");
if (!container) throw new Error("#root no encontrado");

createRoot(container).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
);
