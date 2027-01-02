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

/** VT323 set proportionally, as print sets these cards. See `fonts/README.md`. */
const font = { fontFamily: "Arcade Text", color: "white" } as const;

export const boxes = {
  /** To every edge of the sheet, and down to the black foot of the card. */
  art: { x: 0, y: 0, width: 3264, height: 4020 },

  mana: {
    x: 380,
    y: 401,
    width: 2502,
    // The symbols are sized by this.
    height: 173,
    fontSize: 43,
    shadow: false,
  },
  title: {
    x: 400,
    y: 373,
    width: 2480,
    height: 208,
    fontSize: 150,
    letterSpacing: 3,
    uppercase: true,
    ...font,
  },
  type: {
    x: 392,
    y: 2513,
    width: 2380,
    height: 200,
    fontSize: 108,
    uppercase: true,
    ...font,
  },
  setSymbol: { x: 2590, y: 2528, width: 284, height: 164, align: "right" },
  rules: {
    x: 388,
    y: 2840,
    width: 2500,
    height: 980,
    fontSize: 118,
    lineSpacing: 0.81,
    flavorFontFamily: "Arcade Text",
    ...font,
  },

  /** The whole plate: the rules text stops short of it. Only on cards that have one. */
  pt: {
    x: 2491,
    y: 3690,
    width: 556,
    height: 290,
    fontSize: 131,
    letterSpacing: 14,
    ...font,
  },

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
