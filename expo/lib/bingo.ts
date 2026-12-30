// Reglas del bingo, sin dependencias de pantalla: la lista de animales y el sorteo.

export type AnimalId =
  | "abeja" | "buho" | "caballo" | "cerdito" | "cocodrilo" | "conejo" | "delfin"
  | "elefante" | "erizo" | "gato" | "jirafa" | "koala" | "leon" | "mariposa"
  | "mono" | "panda" | "perro" | "pinguino" | "raton" | "serpiente" | "tortuga";

export type Animal = {
  id: AnimalId;
  nombre: string;
  /** Segundo de la canción en el que aparece el animal. */
  revealTime: number;
};

export const animales: readonly Animal[] = [
  { id: "abeja", nombre: "Abeja", revealTime: 24 },
  { id: "buho", nombre: "Búho", revealTime: 34 },
  { id: "caballo", nombre: "Caballo", revealTime: 33 },
  { id: "cerdito", nombre: "Cerdito", revealTime: 29 },
  { id: "cocodrilo", nombre: "Cocodrilo", revealTime: 29 },
  { id: "conejo", nombre: "Conejo", revealTime: 31 },
  { id: "delfin", nombre: "Delfín", revealTime: 31 },
  { id: "elefante", nombre: "Elefante", revealTime: 27 },
  { id: "erizo", nombre: "Erizo", revealTime: 29 },
  { id: "gato", nombre: "Gato", revealTime: 32 },
  { id: "jirafa", nombre: "Jirafa", revealTime: 39 },
  { id: "koala", nombre: "Koala", revealTime: 26 },
  { id: "leon", nombre: "León", revealTime: 34 },
  { id: "mariposa", nombre: "Mariposa", revealTime: 37 },
  { id: "mono", nombre: "Mono", revealTime: 29 },
  { id: "panda", nombre: "Panda", revealTime: 32 },
  { id: "perro", nombre: "Perro", revealTime: 29 },
  { id: "pinguino", nombre: "Pingüino", revealTime: 40 },
  { id: "raton", nombre: "Ratón", revealTime: 23 },
  { id: "serpiente", nombre: "Serpiente", revealTime: 34 },
  { id: "tortuga", nombre: "Tortuga", revealTime: 32 },
];

/** Baraja la lista completa (Fisher-Yates): cada animal sale una sola vez, en orden aleatorio. */
export function shuffle<T>(arr: readonly T[], random: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const tmp = a[i] as T;
    a[i] = a[j] as T;
    a[j] = tmp;
  }
  return a;
}
