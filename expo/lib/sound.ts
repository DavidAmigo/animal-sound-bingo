import { requireOptionalNativeModule } from "expo";
import type * as AudioModule from "expo-audio";
import { Platform } from "react-native";

// expo-audio lleva código nativo: sin él en la app instalada, el juego sigue en silencio en vez de cerrarse.
const Audio: typeof AudioModule | null =
  Platform.OS === "web" || requireOptionalNativeModule("ExpoAudio") ? require("expo-audio") : null;

export type Sound = {
  play: () => void;
  pause: () => void;
  stop: () => void;
};

let modeSet = false;

/** Empieza a reproducir un audio incluido en la app. Devuelve null si el dispositivo no puede reproducir sonido. */
export function startSound(
  source: number,
  handlers: { onTime?: (seconds: number) => void; onEnd?: () => void; onPlaying?: () => void },
): Sound | null {
  if (!Audio) return null;
  if (!modeSet) {
    modeSet = true;
    Audio.setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  }
  const player = Audio.createAudioPlayer(source, { updateInterval: 200 });
  let stopped = false;
  let announced = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    subscription.remove();
    try {
      player.pause();
      player.remove();
    } catch {
      // El reproductor ya se había liberado.
    }
  };
  const subscription = player.addListener("playbackStatusUpdate", (status) => {
    if (stopped) return;
    if (status.playing && !announced) {
      announced = true;
      handlers.onPlaying?.();
    }
    handlers.onTime?.(status.currentTime);
    if (status.didJustFinish) {
      stop();
      handlers.onEnd?.();
    }
  });
  player.play();
  return {
    play: () => {
      if (!stopped) player.play();
    },
    pause: () => {
      if (!stopped) player.pause();
    },
    stop,
  };
}
