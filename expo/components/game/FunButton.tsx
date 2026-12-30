import { LinearGradient } from "expo-linear-gradient";
import { type SFSymbol, SymbolView } from "expo-symbols";
import { Pressable, Text, View } from "react-native";

import { type ButtonColor, fonts, game } from "@/lib/game-colors";
import { symbolProps } from "@/lib/symbols";

/** Botón tipo caramelo: píldora con degradado, borde blanco, aro de color y relieve inferior. */
export function FunButton({
  color,
  icon,
  label,
  onPress,
  disabled,
  small,
  round,
  textColor,
}: {
  color: ButtonColor;
  icon?: SFSymbol;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  small?: boolean;
  /** Botón circular con solo el texto (los segundos de espera). */
  round?: boolean;
  textColor?: string;
}) {
  const c = game.button[color];
  const iconSize = small ? 26 : 32;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: disabled === true }}
      className={disabled ? "opacity-50" : "active:opacity-80"}
    >
      <View style={{ borderRadius: 999, backgroundColor: game.lip, paddingBottom: 4 }}>
        <View style={{ borderRadius: 999, backgroundColor: c.ring, padding: 2.5 }}>
          <LinearGradient
            colors={[c.from, c.to]}
            style={{
              borderRadius: 999,
              borderWidth: 3,
              borderColor: game.white,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              minHeight: 44,
              minWidth: 44,
              paddingHorizontal: round ? 0 : small ? 8 : 12,
              paddingVertical: 2,
            }}
          >
            {icon ? (
              <View
                style={{
                  width: iconSize,
                  height: iconSize,
                  borderRadius: iconSize / 2,
                  backgroundColor: game.white,
                  borderWidth: 2,
                  borderColor: c.ring,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <SymbolView {...symbolProps(icon)} size={small ? 15 : 19} tintColor={c.icon} />
              </View>
            ) : null}
            <Text
              allowFontScaling={false}
              numberOfLines={1}
              style={{
                fontFamily: fonts.body,
                fontSize: small ? 12 : 15,
                lineHeight: small ? 18 : 22,
                letterSpacing: 0.4,
                textTransform: "uppercase",
                color: textColor ?? game.white,
                textShadowColor: textColor ? "transparent" : "rgba(0,0,0,0.3)",
                textShadowOffset: { width: 1, height: 2 },
                textShadowRadius: 0,
              }}
            >
              {label}
            </Text>
          </LinearGradient>
        </View>
      </View>
    </Pressable>
  );
}
