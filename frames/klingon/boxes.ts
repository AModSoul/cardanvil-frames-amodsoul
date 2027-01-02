import { type CardBoxes } from "@cardanvil/frame-kit";

import rulesShape from "./rules-shape.webp";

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
  /** To the foot of the box's sides, where the card goes black. */
  art: { x: 0, y: 0, width: 3264, height: 3300 },
  mana: {
    x: 399,
    y: 331,
    width: 2502,
    height: 242,
    fontSize: 60,
    shadow: false,
  },
  title: {
    x: 399,
    y: 364,
    width: 2480,
    height: 180,
    fontSize: 118,
    color: "white",
  },
  type: {
    x: 399,
    y: 2534,
    width: 2300,
    height: 160,
    fontSize: 100,
    color: "white",
  },
  setSymbol: { x: 2560, y: 2524, width: 310, height: 180, align: "right" },
  /** The lines start along the box's slanted side, as print's do. */
  rules: {
    x: 270,
    y: 2810,
    width: 2720,
    height: 1080,
    fontSize: 112,
    textAlign: "left",
    color: "white",
    mask: rulesShape,
  },
  pt: {
    x: 2500,
    y: 3850,
    width: 430,
    height: 180,
    fontSize: 120,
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
