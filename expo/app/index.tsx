import { Baloo2_800ExtraBold } from "@expo-google-fonts/baloo-2";
import { Fredoka_700Bold } from "@expo-google-fonts/fredoka";
import { useFonts } from "expo-font";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { SymbolView } from "expo-symbols";
import { useEffect, useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  ZoomIn,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CelebrationVideo } from "@/components/game/CelebrationVideo";
import { FunButton } from "@/components/game/FunButton";
import { StickerText } from "@/components/game/StickerText";
import { type Animal, animales, shuffle } from "@/lib/bingo";
import { useGameScreen } from "@/lib/device";
import {
  animalAudios,
  animalImages,
  bingoCampeonaAudio,
  bingoCampeonAudio,
  celebracionVideo,
  fondoImg,
  inicioAudio,
  interrogacionImg,
} from "@/lib/game-assets";
import { fonts, game } from "@/lib/game-colors";
import { type Sound, startSound } from "@/lib/sound";
import { symbolProps } from "@/lib/symbols";

const TITLE = "BINGO MUSICAL DE ANIMALES";
const DELAYS = [1, 2, 3, 4, 5] as const;

type Mode = "manual" | "auto";

/** Interrogación que late mientras suena la canción. */
function PulsingQuestion({ pulse }: { pulse: boolean }) {
  const opacity = useSharedValue(1);
  useEffect(() => {
    opacity.value = pulse ? withRepeat(withTiming(0.5, { duration: 1000 }), -1, true) : withTiming(1, { duration: 150 });
  }, [pulse, opacity]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return (
    <Animated.View style={[{ flex: 1, alignSelf: "stretch" }, style]}>
      <Image
        source={interrogacionImg}
        contentFit="contain"
        accessibilityLabel="¿Qué animal será?"
        style={{ flex: 1 }}
      />
    </Animated.View>
  );
}

export default function BingoScreen() {
  const [fontsLoaded] = useFonts({ Fredoka_700Bold, Baloo2_800ExtraBold });
  const insets = useSafeAreaInsets();
  const { width: W, height: H } = useWindowDimensions();
  useGameScreen();

  const [queue, setQueue] = useState<Animal[]>([]);
  const [called, setCalled] = useState<Animal[]>([]);
  const [revealedList, setRevealedList] = useState<Animal[]>([]);
  const [current, setCurrent] = useState<Animal | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [started, setStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [songPlaying, setSongPlaying] = useState(false);
  const [confirmAction, setConfirmAction] = useState<null | "iniciar" | "reiniciar">(null);
  const [celebrating, setCelebrating] = useState<null | "nino" | "nina">(null);
  const [mode, setMode] = useState<Mode>("manual");
  const [autoDelay, setAutoDelay] = useState<number>(3);

  const soundRef = useRef<Sound | null>(null);
  const modeRef = useRef(mode);
  const autoDelayRef = useRef(autoDelay);
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // "playing" = audio sonando; "waiting" = audio terminado y esperando para pasar; "idle" = ninguno
  const phaseRef = useRef<"playing" | "waiting" | "idle">("idle");
  const queueRef = useRef<Animal[]>([]);
  const nextRef = useRef<() => void>(() => {});

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  useEffect(() => {
    autoDelayRef.current = autoDelay;
  }, [autoDelay]);

  const clearAutoTimer = () => {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  };

  const scheduleNext = () => {
    clearAutoTimer();
    phaseRef.current = "waiting";
    setIsPlaying(true);
    autoTimerRef.current = setTimeout(() => {
      autoTimerRef.current = null;
      nextRef.current();
    }, autoDelayRef.current * 1000);
  };

  const stopAudio = () => {
    soundRef.current?.stop();
    soundRef.current = null;
    clearAutoTimer();
    phaseRef.current = "idle";
    setIsPlaying(false);
    setSongPlaying(false);
  };

  const reveal = (pick: Animal) => {
    setRevealed(true);
    setRevealedList((list) => (list.some((x) => x.id === pick.id) ? list : [...list, pick]));
  };

  const siguienteAnimal = () => {
    const q = queueRef.current;
    const pick = q[0];
    if (!pick) return;
    stopAudio();
    const rest = q.slice(1);
    queueRef.current = rest;
    setQueue(rest);
    setCurrent(pick);
    setCalled((c) => [...c, pick]);
    setRevealed(false);
    let done = false;
    const sound = startSound(animalAudios[pick.id], {
      onPlaying: () => setIsPlaying(true),
      onTime: (seconds) => {
        if (!done && seconds >= pick.revealTime) {
          done = true;
          reveal(pick);
        }
      },
      onEnd: () => {
        soundRef.current = null;
        setSongPlaying(false);
        if (!done) {
          done = true;
          reveal(pick);
        }
        if (modeRef.current === "auto" && queueRef.current.length > 0) {
          scheduleNext();
        } else {
          phaseRef.current = "idle";
          setIsPlaying(false);
        }
      },
    });
    if (sound) {
      soundRef.current = sound;
      phaseRef.current = "playing";
      setSongPlaying(true);
      setIsPlaying(true);
    } else {
      // Sin sonido disponible, el animal se muestra directamente.
      reveal(pick);
    }
  };
  nextRef.current = siguienteAnimal;

  const iniciarBingo = () => {
    stopAudio();
    setCelebrating(null);
    setStarted(true);
    const newQueue = shuffle(animales);
    setQueue(newQueue);
    queueRef.current = newQueue;
    setCalled([]);
    setRevealedList([]);
    setCurrent(null);
    setRevealed(false);
    const onIntroEnd = () => {
      soundRef.current = null;
      setIsPlaying(false);
      if (modeRef.current === "auto" && queueRef.current.length > 0) scheduleNext();
    };
    const sound = startSound(inicioAudio, { onEnd: onIntroEnd });
    if (sound) {
      soundRef.current = sound;
      setIsPlaying(true);
    } else {
      onIntroEnd();
    }
  };

  const playCelebracion = (kind: "nino" | "nina") => {
    stopAudio();
    setCelebrating(kind);
    const sound = startSound(kind === "nino" ? bingoCampeonAudio : bingoCampeonaAudio, {
      onEnd: () => {
        soundRef.current = null;
        setIsPlaying(false);
        setCelebrating(null);
      },
    });
    if (sound) {
      soundRef.current = sound;
      setIsPlaying(true);
    }
  };

  const playAudio = () => {
    // Reanuda el audio pausado; en la espera del modo automático, vuelve a programar el avance.
    if (soundRef.current) {
      soundRef.current.play();
      setIsPlaying(true);
      return;
    }
    if (modeRef.current === "auto" && phaseRef.current === "waiting" && queueRef.current.length > 0) {
      scheduleNext();
    }
  };

  const pauseAudio = () => {
    soundRef.current?.pause();
    clearAutoTimer();
    setIsPlaying(false);
  };

  useEffect(
    () => () => {
      soundRef.current?.stop();
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    },
    [],
  );

  // ---- Medidas: todo cabe siempre en una pantalla, sin desplazamiento ----
  const landscape = W >= H;
  const availW = W - insets.left - insets.right;
  const titleSize = Math.max(14, Math.min(availW * 0.048, H * (H < 480 ? 0.095 : 0.115), 64));
  const sideW = landscape ? 128 : 0;
  const panelW = Math.max(160, Math.min(768, availW - 16 - 2 * (sideW + 6)));
  const short = H < 480;
  const historyH = Math.max(landscape ? 92 : 120, H * (landscape ? (short ? 0.24 : 0.28) : 0.2));
  const historyInnerW = Math.min(1152, availW - 24) - 20;
  const historyInnerH = historyH - 8 - 16 - 4;
  const gap = 5;
  const cols = landscape ? 11 : 7;
  const rows = landscape ? 2 : 3;
  const thumbW = Math.max(
    20,
    Math.min(70, (historyInnerW - (cols - 1) * gap) / cols, ((historyInnerH - (rows - 1) * gap) / rows - 4) / 1.26),
  );
  const nameSize = Math.max(6, Math.min(11, thumbW * 0.17));
  const bodySize = Math.max(12, Math.min(22, H * 0.04));
  const nameBig = Math.max(20, Math.min(40, H * 0.07));

  const celebrationButtons = (
    <>
      <FunButton color="blue" icon="party.popper.fill" label="Bingo Niño" onPress={() => playCelebracion("nino")} small />
      <FunButton color="pink" icon="party.popper.fill" label="Bingo Niña" onPress={() => playCelebracion("nina")} small />
    </>
  );

  const hint = (text: string, big?: string) => (
    <Text
      allowFontScaling={false}
      style={{
        fontFamily: fonts.body,
        color: game.purple,
        fontSize: bodySize,
        lineHeight: bodySize * 1.25,
        textAlign: "center",
        marginTop: 2,
      }}
    >
      {text}
      {big ? `\n${big}` : ""}
    </Text>
  );

  return (
    <View style={{ flex: 1, backgroundColor: game.sky }}>
      <StatusBar hidden />
      <Image source={fondoImg} contentFit="cover" style={StyleSheet.absoluteFill} accessible={false} />

      {fontsLoaded ? (
        <View
          style={{
            flex: 1,
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
            paddingLeft: insets.left,
            paddingRight: insets.right,
          }}
        >
          {/* CABECERA: título + botones */}
          <View style={{ alignItems: "center", paddingHorizontal: 8, paddingTop: 4, paddingBottom: 4, gap: 4 }}>
            <View
              accessible
              accessibilityRole="header"
              accessibilityLabel="Bingo Musical de Animales"
              style={{ flexDirection: "row", alignItems: "center" }}
            >
              {TITLE.split("").map((ch, i) =>
                ch === " " ? (
                  <View key={i} style={{ width: titleSize * 0.3 }} />
                ) : (
                  <View
                    key={i}
                    style={{ transform: [{ rotate: `${(i % 2 === 0 ? -1 : 1) * 3}deg` }], marginHorizontal: titleSize * 0.02 }}
                  >
                    <StickerText
                      outline={game.white}
                      outlineWidth={Math.max(1.5, titleSize * 0.06)}
                      shadow={{ color: game.purple, x: 2, y: 3 }}
                      style={{
                        fontFamily: fonts.title,
                        fontSize: titleSize,
                        lineHeight: titleSize * 1.2,
                        color: game.rainbow[i % game.rainbow.length] ?? game.white,
                      }}
                    >
                      {ch}
                    </StickerText>
                  </View>
                ),
              )}
            </View>
            <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
              <FunButton color="orange" icon="play.fill" label="Iniciar Bingo" onPress={() => setConfirmAction("iniciar")} />
              <FunButton
                color="green"
                icon="dice.fill"
                label="Siguiente"
                onPress={siguienteAnimal}
                disabled={!started || queue.length === 0 || songPlaying}
              />
              <FunButton
                color="blue"
                icon={isPlaying ? "pause.fill" : "music.note"}
                label={isPlaying ? "Pausa" : "Play"}
                onPress={isPlaying ? pauseAudio : playAudio}
                disabled={!started}
              />
              <FunButton color="pink" icon="arrow.clockwise" label="Reiniciar" onPress={() => setConfirmAction("reiniciar")} />
              {landscape ? null : celebrationButtons}
            </View>
          </View>

          {/* ZONA CENTRAL */}
          <View
            style={{
              flex: 1,
              minHeight: 0,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "stretch",
              paddingHorizontal: 8,
              paddingVertical: 4,
              gap: 6,
            }}
          >
            {landscape ? <View style={{ width: sideW }} /> : null}
            <View style={{ width: panelW, borderRadius: 24, backgroundColor: game.frameShadow, paddingBottom: 5 }}>
              <LinearGradient
                colors={[game.frameTop, game.frameBottom]}
                style={{ flex: 1, borderRadius: 24, padding: 6 }}
              >
                <LinearGradient
                  colors={[game.creamTop, game.creamBottom]}
                  style={{ flex: 1, borderRadius: 19, padding: 5 }}
                >
                  <View
                    style={{
                      flex: 1,
                      borderRadius: 15,
                      borderWidth: 2,
                      borderStyle: "dashed",
                      borderColor: game.white,
                      padding: 6,
                      alignItems: "center",
                    }}
                  >
                    <View style={{ flex: 1, minHeight: 0, alignSelf: "stretch", alignItems: "center" }}>
                      {celebrating ? (
                        <View
                          style={{
                            flex: 1,
                            aspectRatio: 16 / 9,
                            maxWidth: "100%",
                            borderRadius: 20,
                            borderWidth: 4,
                            borderColor: game.white,
                            overflow: "hidden",
                            backgroundColor: game.white,
                          }}
                        >
                          <CelebrationVideo source={celebracionVideo} />
                        </View>
                      ) : current && revealed ? (
                        <>
                          <Animated.View
                            key={current.id}
                            entering={ZoomIn.duration(300)}
                            style={{
                              flex: 1,
                              aspectRatio: 1,
                              maxWidth: "100%",
                              borderRadius: 20,
                              borderWidth: 4,
                              borderColor: game.white,
                              overflow: "hidden",
                              backgroundColor: game.white,
                            }}
                          >
                            <Image
                              source={animalImages[current.id]}
                              contentFit="contain"
                              accessibilityLabel={current.nombre}
                              style={{ flex: 1 }}
                            />
                          </Animated.View>
                          <StickerText
                            outline={game.purple}
                            outlineWidth={2}
                            label={current.nombre}
                            style={{
                              fontFamily: fonts.body,
                              fontSize: nameBig,
                              lineHeight: nameBig * 1.2,
                              letterSpacing: 1,
                              textTransform: "uppercase",
                              color: game.white,
                            }}
                          >
                            {current.nombre}
                          </StickerText>
                        </>
                      ) : (
                        <>
                          <PulsingQuestion pulse={current !== null} />
                          {current
                            ? hint("Escucha la canción...", "¿QUÉ ANIMAL SERÁ?")
                            : hint(
                                started
                                  ? "Pulsa «Siguiente» para sacar el primero"
                                  : "Pulsa «Iniciar Bingo» para empezar",
                              )}
                        </>
                      )}
                    </View>

                    {/* Contador */}
                    <View style={{ marginTop: 2, borderRadius: 999, backgroundColor: game.purpleDeep, paddingBottom: 2 }}>
                      <LinearGradient
                        colors={[game.purpleLight, game.purpleMid]}
                        style={{
                          borderRadius: 999,
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 4,
                          paddingHorizontal: 10,
                          paddingVertical: 1,
                        }}
                      >
                        <SymbolView {...symbolProps("star.fill")} size={12} tintColor={game.star} />
                        <Text
                          allowFontScaling={false}
                          accessibilityLabel={`${called.length} de ${animales.length} animales cantados`}
                          style={{
                            fontFamily: fonts.body,
                            fontSize: 12,
                            lineHeight: 17,
                            color: game.white,
                            fontVariant: ["tabular-nums"],
                          }}
                        >
                          {called.length} / {animales.length}
                        </Text>
                      </LinearGradient>
                    </View>
                  </View>
                </LinearGradient>
              </LinearGradient>
            </View>
            {landscape ? (
              <View style={{ width: sideW, justifyContent: "center", alignItems: "flex-start", gap: 8 }}>
                {celebrationButtons}
              </View>
            ) : null}
          </View>

          {/* HISTORIAL */}
          <View style={{ height: historyH, paddingHorizontal: 12, paddingBottom: 8, paddingTop: 0, alignItems: "center" }}>
            <View
              style={{
                flex: 1,
                width: "100%",
                maxWidth: 1152,
                borderRadius: 16,
                borderWidth: 2,
                borderColor: game.historyBorder,
                backgroundColor: game.historyFill,
                padding: 8,
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {revealedList.length === 0 ? (
                <View style={{ alignItems: "center" }}>
                  <StickerText
                    outline={game.purple}
                    outlineWidth={1.5}
                    style={{ fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: game.white, textAlign: "center" }}
                  >
                    Los animales cantados aparecerán aquí
                  </StickerText>
                </View>
              ) : (
                <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap }}>
                  {revealedList.map((a) => (
                    <View
                      key={a.id}
                      accessible
                      accessibilityLabel={a.nombre}
                      style={{
                        width: thumbW,
                        borderRadius: 10,
                        borderWidth: 2,
                        borderColor: game.thumbBorder,
                        backgroundColor: game.white,
                        overflow: "hidden",
                        alignItems: "center",
                      }}
                    >
                      <Image
                        source={animalImages[a.id]}
                        contentFit="cover"
                        style={{ width: thumbW - 4, height: thumbW - 4 }}
                      />
                      <Text
                        allowFontScaling={false}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        style={{
                          width: thumbW - 4,
                          fontFamily: fonts.body,
                          fontSize: nameSize,
                          lineHeight: nameSize * 1.35,
                          textAlign: "center",
                          textTransform: "uppercase",
                          color: game.purple,
                        }}
                      >
                        {a.nombre}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </View>

          {/* Ventana de configuración de partida */}
          {confirmAction !== null ? (
            <View
              style={[
                StyleSheet.absoluteFill,
                { alignItems: "center", justifyContent: "center", padding: 12, paddingTop: 12 + insets.top },
              ]}
            >
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Cerrar"
                onPress={() => setConfirmAction(null)}
                style={[StyleSheet.absoluteFill, { backgroundColor: game.scrim }]}
              />
              <View
                style={{
                  width: "100%",
                  maxWidth: 520,
                  maxHeight: "100%",
                  borderRadius: 32,
                  backgroundColor: game.frameShadow,
                  paddingBottom: 6,
                }}
              >
                <LinearGradient
                  colors={[game.creamTop, game.creamBottom]}
                  style={{ borderRadius: 32, borderWidth: 6, borderColor: game.white, flexShrink: 1 }}
                >
                  <ScrollView
                    bounces={false}
                    contentContainerStyle={{ padding: 14, alignItems: "center", gap: 8 }}
                  >
                    <StickerText
                      outline={game.white}
                      outlineWidth={2}
                      style={{
                        fontFamily: fonts.title,
                        fontSize: 26,
                        lineHeight: 32,
                        textTransform: "uppercase",
                        color: game.purple,
                      }}
                    >
                      {confirmAction === "iniciar" ? "¡Nueva partida!" : "¡Reiniciar partida!"}
                    </StickerText>

                    {confirmAction === "reiniciar" ? (
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 8,
                          borderRadius: 16,
                          borderWidth: 2,
                          borderStyle: "dashed",
                          borderColor: game.warnBorder,
                          backgroundColor: game.warnFill,
                          paddingHorizontal: 12,
                          paddingVertical: 6,
                        }}
                      >
                        <SymbolView {...symbolProps("exclamationmark.triangle.fill")} size={20} tintColor={game.warnText} />
                        <Text
                          allowFontScaling={false}
                          style={{ flex: 1, fontFamily: fonts.body, fontSize: 14, lineHeight: 18, color: game.warnText }}
                        >
                          Se borrará todo el progreso actual y comenzarás una nueva partida.
                        </Text>
                      </View>
                    ) : null}

                    <Text allowFontScaling={false} style={styles.sectionLabel}>
                      Modo de juego
                    </Text>
                    <View style={{ flexDirection: "row", justifyContent: "center", gap: 8 }}>
                      <FunButton
                        color={mode === "manual" ? "green" : "gray"}
                        label="Manual"
                        onPress={() => setMode("manual")}
                      />
                      <FunButton
                        color={mode === "auto" ? "green" : "gray"}
                        label="Automático"
                        onPress={() => setMode("auto")}
                      />
                    </View>

                    {mode === "auto" ? (
                      <>
                        <Text allowFontScaling={false} style={styles.sectionLabel}>
                          Espera entre animales
                        </Text>
                        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
                          {DELAYS.map((s) => (
                            <FunButton
                              key={s}
                              round
                              color={autoDelay === s ? "blue" : "off"}
                              {...(autoDelay === s ? {} : { textColor: game.offText })}
                              label={`${s}s`}
                              onPress={() => setAutoDelay(s)}
                            />
                          ))}
                        </View>
                      </>
                    ) : null}

                    <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 6 }}>
                      <FunButton color="gray" label="Cancelar" onPress={() => setConfirmAction(null)} />
                      <FunButton
                        color="orange"
                        icon="play.fill"
                        label="Comenzar partida"
                        onPress={() => {
                          setConfirmAction(null);
                          iniciarBingo();
                        }}
                      />
                    </View>
                  </ScrollView>
                </LinearGradient>
              </View>
            </View>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 20,
    textTransform: "uppercase",
    color: game.purple,
  },
});
