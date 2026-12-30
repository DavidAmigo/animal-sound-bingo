import { requireOptionalNativeModule } from "expo";
import type * as KeepAwakeModule from "expo-keep-awake";
import type * as NavigationBarModule from "expo-navigation-bar";
import { useEffect } from "react";
import { Platform } from "react-native";

const KeepAwake: typeof KeepAwakeModule | null =
  Platform.OS !== "web" && requireOptionalNativeModule("ExpoKeepAwake") ? require("expo-keep-awake") : null;

const NavigationBar: typeof NavigationBarModule | null =
  Platform.OS === "android" && requireOptionalNativeModule("ExpoNavigationBar")
    ? require("expo-navigation-bar")
    : null;

/** Pantalla completa y sin apagarse sola: una canción dura más que el tiempo de espera de la pantalla. */
export function useGameScreen() {
  useEffect(() => {
    KeepAwake?.activateKeepAwakeAsync("bingo").catch(() => {});
    NavigationBar?.setVisibilityAsync("hidden").catch(() => {});
    return () => {
      KeepAwake?.deactivateKeepAwake("bingo").catch(() => {});
    };
  }, []);
}
