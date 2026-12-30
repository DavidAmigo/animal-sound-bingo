import { expect, test } from "bun:test";

import { animales, shuffle } from "./bingo";

test("el sorteo usa los 21 animales, cada uno una sola vez", () => {
  expect(animales.length).toBe(21);
  for (let n = 0; n < 50; n++) {
    const ids = shuffle(animales).map((a) => a.id);
    expect(ids.length).toBe(21);
    expect(new Set(ids).size).toBe(21);
  }
});

test("el pingüino aparece en el segundo 40 y el koala en el 26", () => {
  expect(animales.find((a) => a.id === "pinguino")?.revealTime).toBe(40);
  expect(animales.find((a) => a.id === "koala")?.revealTime).toBe(26);
});
