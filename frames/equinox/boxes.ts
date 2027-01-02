import { type CardBoxes } from "@cardanvil/frame-kit";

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
  art: { x: 300, y: 560, width: 2670, height: 3420 },
  mana: { x: 402, y: 391, width: 2488, height: 168, fontSize: 55 },
  title: { x: 432, y: 379, width: 2440, height: 176, fontSize: 119.5 },
  type: { x: 426, y: 2507, width: 2150, height: 176, fontSize: 101.5 },
  setSymbol: { x: 2510, y: 2505, width: 330, height: 173, align: "right" },
  rules: { x: 430, y: 2770, width: 2440, height: 1150, fontSize: 112.5 },
  pt: { x: 2509, y: 3839, width: 420, height: 220, fontSize: 118 },
  ptImage: { x: 2467, y: 3805 },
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

/** The front of a transforming card, with the back's power and toughness by the arrow. */
export const sunBoxes = {
  art: { x: 300, y: 560, width: 2670, height: 3420 },
  mana: { x: 402, y: 391, width: 2488, height: 168, fontSize: 55 },
  title: { x: 432, y: 379, width: 2440, height: 176, fontSize: 119.5 },
  type: { x: 426, y: 2507, width: 2150, height: 176, fontSize: 101.5 },
  setSymbol: { x: 2510, y: 2505, width: 330, height: 173, align: "right" },
  rules: { x: 430, y: 2770, width: 2440, height: 1150, fontSize: 112.5 },
  pt: { x: 2509, y: 3839, width: 420, height: 220, fontSize: 118 },
  ptImage: { x: 2467, y: 3805 },
  flipsidePt: {
    x: 2564,
    y: 3655,
    width: 330,
    height: 120,
    fontSize: 92,
    color: "white",
    textAlign: "right",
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

/** Its back: white words on dark bars, the type line past the color's dot. */
export const moonBoxes = {
  art: { x: 300, y: 560, width: 2670, height: 3420 },
  mana: { x: 402, y: 391, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 420,
    y: 379,
    width: 2440,
    height: 176,
    fontSize: 119.5,
    color: "white",
  },
  type: {
    x: 452,
    y: 2507,
    width: 2104,
    height: 176,
    fontSize: 101.5,
    color: "white",
  },
  setSymbol: { x: 2510, y: 2505, width: 330, height: 173, align: "right" },
  rules: { x: 430, y: 2770, width: 2440, height: 1150, fontSize: 112.5 },
  pt: {
    x: 2509,
    y: 3839,
    width: 420,
    height: 220,
    fontSize: 118,
    color: "white",
  },
  ptImage: { x: 2464, y: 3829 },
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

/** A planeswalker, its abilities past the planks. */
export const walkerBoxes = {
  art: { x: 300, y: 560, width: 2670, height: 3420 },
  mana: { x: 402, y: 391, width: 2488, height: 168, fontSize: 55 },
  title: { x: 432, y: 379, width: 2440, height: 176, fontSize: 119.5 },
  type: { x: 426, y: 2507, width: 2150, height: 176, fontSize: 101.5 },
  setSymbol: { x: 2510, y: 2505, width: 330, height: 173, align: "right" },
  abilities: { x: 505, y: 2755, width: 2360, height: 1180, fontSize: 106.25 },
  startingLoyalty: {
    x: 2540,
    y: 3806,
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
export const walkerTwo = {
  art: { x: 300, y: 560, width: 2670, height: 3420 },
  mana: { x: 402, y: 391, width: 2488, height: 168, fontSize: 55 },
  title: { x: 432, y: 379, width: 2440, height: 176, fontSize: 119.5 },
  type: { x: 426, y: 2507, width: 2150, height: 176, fontSize: 101.5 },
  setSymbol: { x: 2510, y: 2505, width: 330, height: 173, align: "right" },
  abilities: { x: 505, y: 2755, width: 2360, height: 1180, fontSize: 112.5 },
  startingLoyalty: {
    x: 2540,
    y: 3806,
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

/** Four are set smaller. */
export const walkerFour = {
  art: { x: 300, y: 560, width: 2670, height: 3420 },
  mana: { x: 402, y: 391, width: 2488, height: 168, fontSize: 55 },
  title: { x: 432, y: 379, width: 2440, height: 176, fontSize: 119.5 },
  type: { x: 426, y: 2507, width: 2150, height: 176, fontSize: 101.5 },
  setSymbol: { x: 2510, y: 2505, width: 330, height: 173, align: "right" },
  abilities: { x: 505, y: 2755, width: 2360, height: 1180, fontSize: 84.375 },
  startingLoyalty: {
    x: 2540,
    y: 3806,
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

/** The same for a planeswalker's back. */
export const walkerBackBoxes = {
  art: { x: 300, y: 560, width: 2670, height: 3420 },
  mana: { x: 402, y: 391, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 420,
    y: 379,
    width: 2440,
    height: 176,
    fontSize: 119.5,
    color: "white",
  },
  type: {
    x: 452,
    y: 2507,
    width: 2104,
    height: 176,
    fontSize: 101.5,
    color: "white",
  },
  setSymbol: { x: 2510, y: 2505, width: 330, height: 173, align: "right" },
  abilities: { x: 505, y: 2755, width: 2360, height: 1180, fontSize: 106.25 },
  startingLoyalty: {
    x: 2540,
    y: 3806,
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

/** Two abilities. */
export const walkerBackTwo = {
  art: { x: 300, y: 560, width: 2670, height: 3420 },
  mana: { x: 402, y: 391, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 420,
    y: 379,
    width: 2440,
    height: 176,
    fontSize: 119.5,
    color: "white",
  },
  type: {
    x: 452,
    y: 2507,
    width: 2104,
    height: 176,
    fontSize: 101.5,
    color: "white",
  },
  setSymbol: { x: 2510, y: 2505, width: 330, height: 173, align: "right" },
  abilities: { x: 505, y: 2755, width: 2360, height: 1180, fontSize: 112.5 },
  startingLoyalty: {
    x: 2540,
    y: 3806,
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

/** Four. */
export const walkerBackFour = {
  art: { x: 300, y: 560, width: 2670, height: 3420 },
  mana: { x: 402, y: 391, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 420,
    y: 379,
    width: 2440,
    height: 176,
    fontSize: 119.5,
    color: "white",
  },
  type: {
    x: 452,
    y: 2507,
    width: 2104,
    height: 176,
    fontSize: 101.5,
    color: "white",
  },
  setSymbol: { x: 2510, y: 2505, width: 330, height: 173, align: "right" },
  abilities: { x: 505, y: 2755, width: 2360, height: 1180, fontSize: 84.375 },
  startingLoyalty: {
    x: 2540,
    y: 3806,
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
