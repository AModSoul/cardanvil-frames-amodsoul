import { type CardBoxes, type TextBoxOverride } from "@cardanvil/frame-kit";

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

const letters = {
  fontFamily: "Lobby Card",
  fontWeight: "normal",
  uppercase: true,
} as const;

/** Print's inks: the dark one names and P/T are in, and the light one of the type line. */
const DARK = {
  w: "#423036",
  u: "#00374c",
  b: "#291b2c",
  r: "#400200",
  g: "#023023",
  m: "#4c2311",
  a: "#1c2b31",
  l: "#33231a",
} as const;
const LIGHT = {
  w: "#e0d4a1",
  u: "#8adafd",
  b: "#a8a4b9",
  r: "#f1887c",
  g: "#8ab89c",
  m: "#edba44",
  a: "#d3dbd0",
  l: "#e2bd97",
} as const;
/** A two-color card's dark ink is a gray of its own. */
const TWO_COLOR_DARK = "#332e2a";

/** By the card's own color, so a colored artifact is lettered as its frame is, then gold and land. */
const inks = (by: Record<keyof typeof DARK, string>): TextBoxOverride[] => [
  ...(["w", "u", "b", "r", "g"] as const).map((color) => ({
    when: { pinlines: { 0: color } },
    style: { color: by[color] },
  })),
  ...(["m", "l"] as const).map((color) => ({
    when: { frameColor: color },
    style: { color: by[color] },
  })),
];
const dark: TextBoxOverride[] = [
  ...inks(DARK),
  {
    when: { frameColor: "m", pinlines: { 1: ["w", "u", "b", "r", "g"] } },
    style: { color: TWO_COLOR_DARK },
  },
];

export const boxes = {
  /** From under the name's band, which the art can stand in front of, to the slanted line. */
  art: { x: 0, y: 560, width: 3264, height: 2030 },

  mana: {
    x: 370,
    y: 336,
    width: 2520,
    height: 168,
    fontSize: 55,
    shadow: false,
  },
  title: {
    x: 380,
    y: 334,
    width: 2490,
    height: 172,
    fontSize: 171,
    letterSpacing: 2.5,
    color: DARK.a,
    overrides: dark,
    ...letters,
  },
  type: {
    x: 374,
    y: 2610,
    width: 2240,
    height: 156,
    fontSize: 149,
    color: LIGHT.a,
    overrides: inks(LIGHT),
    ...letters,
  },
  /** In the middle of the saucer. */
  setSymbol: { x: 2712, y: 2552, width: 174, height: 176, align: "center" },
  rules: {
    x: 466,
    y: 2850,
    width: 2340,
    height: 1050,
    fontSize: 82.5,
    fontFamily: "Lobby Text",
    flavorFontFamily: "Lobby Text",
    color: "#26231f",
  },

  /** Only drawn on cards that have power and toughness. */
  pt: {
    x: 2556,
    y: 3870,
    width: 396,
    height: 168,
    fontSize: 110,
    color: DARK.a,
    overrides: dark,
    ...letters,
  },
  ptImage: { x: 2544, y: 3836 },

  /** The artist line and set information along the bottom. */
  collectorInfo: {
    x: 333,
    y: 4015,
    width: 2200,
    height: 200,
    fontSize: 50,
    color: "white",
    letterSpacing: 7.5,
  },
} as const satisfies CardBoxes;
