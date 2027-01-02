import { type CardBoxes } from "@cardanvil/frame-kit";

/** Cards whose bars are too light for white words. */
const PALE = ["w", "m", "a", "c", "l"] as const;

/**
 * Where everything sits on the card.
 *
 * Absolute pixels on a 3264 x 4440 canvas — the full printed sheet *including
 * bleed*, 2.72 x 3.7 in at 1200 DPI. The card face inside it is 63 x 88 mm,
 * leaving roughly 3 mm of bleed on every edge, so `y: 0` is above the top of
 * the card rather than at it.
 *
 * `fontSize` is in points, not pixels; the renderer converts.
 */
export const boxes = {
  art: { x: 300, y: 560, width: 2660, height: 1935 },
  mana: { x: 402, y: 402, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 394,
    y: 384,
    width: 2450,
    height: 176,
    fontSize: 119.5,
    color: "white",
    shadow: true,
    shadowOffsetX: 5,
    shadowOffsetY: 6,
    overrides: [
      { when: { pinlines: PALE }, style: { color: "black", shadow: false } },
    ],
  },
  type: {
    x: 391,
    y: 2512,
    width: 2160,
    height: 176,
    fontSize: 101.5,
    color: "white",
    shadow: true,
    shadowOffsetX: 5,
    shadowOffsetY: 6,
    overrides: [
      { when: { pinlines: PALE }, style: { color: "black", shadow: false } },
    ],
  },
  setSymbol: { x: 2510, y: 2513, width: 366, height: 173, align: "right" },
  rules: { x: 450, y: 2790, width: 2412, height: 1110, fontSize: 112.5 },
  pt: {
    x: 2451,
    y: 3840,
    width: 492,
    height: 230,
    fontSize: 118,
    color: "white",
    overrides: [
      {
        when: { frameColor: ["w", "m", "a", "c", "v", "l"] },
        style: { color: "black" },
      },
    ],
  },
  ptImage: { x: 2400, y: 3803 },
  collectorInfo: {
    x: 340,
    y: 4010,
    width: 2000,
    height: 200,
    fontSize: 50,
    color: "white",
    letterSpacing: 7.5,
  },
} as const satisfies CardBoxes;

/** A planeswalker's bars are higher than a card's. */
export const walkerBoxes = {
  art: { x: 300, y: 490, width: 2660, height: 3480 },
  mana: { x: 402, y: 342, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 394,
    y: 323,
    width: 2450,
    height: 176,
    fontSize: 119.5,
    color: "white",
    shadow: true,
    shadowOffsetX: 5,
    shadowOffsetY: 6,
    overrides: [
      { when: { pinlines: PALE }, style: { color: "black", shadow: false } },
    ],
  },
  type: {
    x: 391,
    y: 2512,
    width: 2160,
    height: 176,
    fontSize: 101.5,
    color: "white",
    shadow: true,
    shadowOffsetX: 5,
    shadowOffsetY: 6,
    overrides: [
      { when: { pinlines: PALE }, style: { color: "black", shadow: false } },
    ],
  },
  setSymbol: { x: 2510, y: 2513, width: 366, height: 173, align: "right" },
  abilities: { x: 490, y: 2755, width: 2400, height: 1185, fontSize: 106.25 },
  startingLoyalty: {
    x: 2540,
    y: 3796,
    width: 438,
    height: 275,
    fontSize: 150,
    color: "white",
  },
  collectorInfo: {
    x: 340,
    y: 4010,
    width: 2000,
    height: 200,
    fontSize: 50,
    color: "white",
    letterSpacing: 7.5,
  },
} as const satisfies CardBoxes;

/** Two abilities are set larger. */
export const twoAbilityBoxes = {
  art: { x: 300, y: 490, width: 2660, height: 3480 },
  mana: { x: 402, y: 342, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 394,
    y: 323,
    width: 2450,
    height: 176,
    fontSize: 119.5,
    color: "white",
    shadow: true,
    shadowOffsetX: 5,
    shadowOffsetY: 6,
    overrides: [
      { when: { pinlines: PALE }, style: { color: "black", shadow: false } },
    ],
  },
  type: {
    x: 391,
    y: 2512,
    width: 2160,
    height: 176,
    fontSize: 101.5,
    color: "white",
    shadow: true,
    shadowOffsetX: 5,
    shadowOffsetY: 6,
    overrides: [
      { when: { pinlines: PALE }, style: { color: "black", shadow: false } },
    ],
  },
  setSymbol: { x: 2510, y: 2513, width: 366, height: 173, align: "right" },
  abilities: { x: 490, y: 2755, width: 2400, height: 1185, fontSize: 112.5 },
  startingLoyalty: {
    x: 2540,
    y: 3796,
    width: 438,
    height: 275,
    fontSize: 150,
    color: "white",
  },
  collectorInfo: {
    x: 340,
    y: 4010,
    width: 2000,
    height: 200,
    fontSize: 50,
    color: "white",
    letterSpacing: 7.5,
  },
} as const satisfies CardBoxes;

/** Four abilities have a taller box. */
export const tallBoxes = {
  art: { x: 300, y: 490, width: 2660, height: 3480 },
  mana: { x: 402, y: 342, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 394,
    y: 323,
    width: 2450,
    height: 176,
    fontSize: 119.5,
    color: "white",
    shadow: true,
    shadowOffsetX: 5,
    shadowOffsetY: 6,
    overrides: [
      { when: { pinlines: PALE }, style: { color: "black", shadow: false } },
    ],
  },
  type: {
    x: 391,
    y: 2227,
    width: 2160,
    height: 176,
    fontSize: 101.5,
    color: "white",
    shadow: true,
    shadowOffsetX: 5,
    shadowOffsetY: 6,
    overrides: [
      { when: { pinlines: PALE }, style: { color: "black", shadow: false } },
    ],
  },
  setSymbol: { x: 2510, y: 2228, width: 366, height: 173, align: "right" },
  abilities: { x: 490, y: 2470, width: 2400, height: 1470, fontSize: 84.375 },
  startingLoyalty: {
    x: 2540,
    y: 3796,
    width: 438,
    height: 275,
    fontSize: 150,
    color: "white",
  },
  collectorInfo: {
    x: 340,
    y: 4010,
    width: 2000,
    height: 200,
    fontSize: 50,
    color: "white",
    letterSpacing: 7.5,
  },
} as const satisfies CardBoxes;
