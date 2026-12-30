// Paleta fija del juego: es una escena ilustrada, igual en modo claro y oscuro.
export const game = {
  sky: "#7ec8ee",
  white: "#ffffff",
  purple: "#6d28d9",
  purpleDeep: "#5b21b6",
  purpleLight: "#c084fc",
  purpleMid: "#9333ea",
  star: "#fde047",
  creamTop: "#fff8d6",
  creamBottom: "#ffe9a8",
  frameTop: "#ffb84d",
  frameBottom: "#ff9a2e",
  frameShadow: "#c2410c",
  thumbBorder: "#fb923c",
  historyFill: "rgba(255,255,255,0.3)",
  historyBorder: "rgba(255,255,255,0.6)",
  scrim: "rgba(0,0,0,0.6)",
  lip: "rgba(0,0,0,0.22)",
  warnText: "#9d174d",
  warnBorder: "#ec4899",
  warnFill: "rgba(255,255,255,0.7)",
  offText: "#475569",
  rainbow: ["#ef4444", "#f97316", "#facc15", "#22c55e", "#06b6d4", "#3b82f6", "#a855f7", "#ec4899"],
  button: {
    orange: { from: "#ffb547", to: "#ff7a00", ring: "#c2410c", icon: "#ff7a00" },
    green: { from: "#9be36b", to: "#3fa531", ring: "#166534", icon: "#15803d" },
    blue: { from: "#7fd0ff", to: "#2b8ee0", ring: "#1d4ed8", icon: "#2563eb" },
    pink: { from: "#ff8fc4", to: "#ec4899", ring: "#9d174d", icon: "#db2777" },
    gray: { from: "#b4b4b4", to: "#737373", ring: "#525252", icon: "#525252" },
    off: { from: "#f1f5f9", to: "#e2e8f0", ring: "#94a3b8", icon: "#475569" },
  },
} as const;

export type ButtonColor = keyof typeof game.button;

export const fonts = {
  title: "Fredoka_700Bold",
  body: "Baloo2_800ExtraBold",
} as const;
