import {
  type CardColors,
  type RenderCondition,
  type TintedImage,
} from "@cardanvil/frame-kit";

import { characters, shapes } from "./art";

/**
 * The frame's colors. The white lines and the dark panels are one picture; the cells beside
 * them come as shapes, painted here, so a card of two colors can have both.
 *
 * Gold and artifact cards are printed with two tones: most cells in one, a scatter of accents in
 * the other. A card of two colors takes its first color for the cells and its second for the
 * accents. A card of one color has the same color in both.
 */
type Palette = CardColors["palette"];

/** Measured from TMC 83-97. Print has no colorless card (Arena's color) or land (made for this). */
const CELLS = {
  w: "#77a2c3",
  u: "#1295d1",
  b: "#5c5c5e",
  r: "#ea4e3b",
  g: "#40b54e",
  m: "#fac926",
  a: "#8ecbe2",
  c: "#b9a7a0",
  l: "#b98b5e",
  v: "#8ecbe2",
} as const satisfies Palette;

const ACCENTS = {
  ...CELLS,
  m: "#e4812d",
  a: "#5898c4",
  l: "#8a6242",
  v: "#5898c4",
} as const satisfies Palette;

/** White in cream, for a white card that should not look blue. */
const CREAM = { w: "#cdb15f" } as const;

export const TWO_COLORS = { both: "Both Colors", gold: "Gold" } as const;
export const WHITE = {
  print: "Blue-Gray (As Printed)",
  cream: "Cream",
} as const;
export const NO_CHARACTER = "None";

/** One shape's entries: one for each pair of the two settings that color it. */
const painted = (
  shape: { src: string; x: number; y: number },
  palette: Palette,
  part: number,
  more?: Partial<TintedImage>,
): TintedImage[] =>
  Object.values(TWO_COLORS).flatMap((twoColors) =>
    Object.values(WHITE).map((white) => ({
      ...shape,
      ...more,
      color: {
        palette: white === WHITE.cream ? { ...palette, ...CREAM } : palette,
        maxParts: twoColors === TWO_COLORS.both ? 2 : 1,
        part,
      },
      when: { settings: { twoColors, white } } satisfies RenderCondition,
    })),
  );

const plate = { showWith: "powerToughness" } as const;

export const tintedImages: TintedImage[] = [
  ...painted(shapes.lines, CELLS, 0),
  ...painted(shapes.accents, ACCENTS, 1),
  // The plate's panel is solid, to hide the lines of the box it sits on.
  { ...shapes.plateBlack, ...plate, color: "#000000" },
  { ...shapes.plateWhite, ...plate, color: "#ffffff" },
  ...painted(shapes.plateLines, CELLS, 0, plate),
  ...painted(shapes.plateAccents, ACCENTS, 1, plate),
  ...Object.entries(characters).map(([character, image]) => ({
    ...image,
    color: "#ffffff",
    keepColors: true,
    when: { settings: { character } },
  })),
];
