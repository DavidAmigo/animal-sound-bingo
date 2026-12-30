import { Text, type TextStyle, View } from "react-native";

const ring: readonly (readonly [number, number])[] = [
  [-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1],
];

// Las copias del contorno se extienden por igual a ambos lados para no partir la línea al redondear el ancho.
const SPREAD = 300;

/** Texto de una línea con contorno, como una pegatina: React Native no tiene trazo de texto. */
export function StickerText({
  children,
  style,
  outline,
  outlineWidth = 2,
  shadow,
  label,
}: {
  children: string;
  style: TextStyle;
  outline: string;
  outlineWidth?: number;
  shadow?: { color: string; x: number; y: number };
  label?: string;
}) {
  return (
    <View accessible={label !== undefined} accessibilityLabel={label}>
      {shadow
        ? ring.map(([dx, dy], i) => (
            <Text
              key={`s${i}`}
              allowFontScaling={false}
              aria-hidden
              style={[
                style,
                { position: "absolute", textAlign: "center", left: dx * outlineWidth + shadow.x - SPREAD, right: -dx * outlineWidth - shadow.x - SPREAD, top: dy * outlineWidth + shadow.y, color: shadow.color },
              ]}
            >
              {children}
            </Text>
          ))
        : null}
      {ring.map(([dx, dy], i) => (
        <Text
          key={i}
          allowFontScaling={false}
          aria-hidden
          style={[style, { position: "absolute", textAlign: "center", left: dx * outlineWidth - SPREAD, right: -dx * outlineWidth - SPREAD, top: dy * outlineWidth, color: outline }]}
        >
          {children}
        </Text>
      ))}
      <Text allowFontScaling={false} aria-hidden={label !== undefined} style={style}>
        {children}
      </Text>
    </View>
  );
}
