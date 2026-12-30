import { requireOptionalNativeModule } from "expo";
import type * as VideoModule from "expo-video";
import { Platform, View } from "react-native";

import { fonts, game } from "@/lib/game-colors";

import { StickerText } from "./StickerText";

// expo-video lleva código nativo: sin él, la celebración muestra un cartel en lugar de cerrarse la app.
const Video: typeof VideoModule | null =
  Platform.OS === "web" || requireOptionalNativeModule("ExpoVideo") ? require("expo-video") : null;

function Player({ lib, source }: { lib: typeof VideoModule; source: number }) {
  const player = lib.useVideoPlayer(source, (p) => {
    p.loop = true;
    p.muted = true;
    // El sonido de la felicitación lo pone el audio aparte: el vídeo no debe cortarlo.
    p.audioMixingMode = "mixWithOthers";
    p.play();
  });
  return (
    <lib.VideoView
      player={player}
      nativeControls={false}
      contentFit="cover"
      style={{ width: "100%", height: "100%" }}
    />
  );
}

/** Vídeo de celebración en bucle y sin sonido, incluido en la app. */
export function CelebrationVideo({ source }: { source: number }) {
  if (!Video) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <StickerText
          outline={game.purple}
          outlineWidth={3}
          style={{ fontFamily: fonts.title, fontSize: 56, lineHeight: 68, color: game.white }}
        >
          ¡BINGO!
        </StickerText>
      </View>
    );
  }
  return <Player lib={Video} source={source} />;
}
