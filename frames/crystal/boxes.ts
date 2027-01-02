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
  art: { x: 0, y: 0, width: 3264, height: 4000 },
  mana: { x: 380, y: 398, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 372,
    y: 384,
    width: 2450,
    height: 176,
    fontSize: 119.5,
    color: "white",
  },
  type: {
    x: 371,
    y: 2515,
    width: 2250,
    height: 176,
    fontSize: 101.5,
    color: "white",
  },
  setSymbol: { x: 2555, y: 2517, width: 330, height: 173, align: "right" },
  rules: {
    x: 396,
    y: 2830,
    width: 2500,
    height: 1110,
    fontSize: 106,
    color: "white",
  },
  pt: {
    x: 2460,
    y: 3815,
    width: 490,
    height: 250,
    fontSize: 118,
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
