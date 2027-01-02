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
  art: { x: 320, y: 560, width: 2624, height: 1920 },
  mana: { x: 380, y: 396, width: 2500, height: 168, fontSize: 55 },
  title: { x: 394, y: 381, width: 2450, height: 176, fontSize: 118 },
  type: { x: 394, y: 2506, width: 2250, height: 176, fontSize: 100.5 },
  setSymbol: { x: 2546, y: 2510, width: 330, height: 172, align: "right" },
  rules: { x: 400, y: 2790, width: 2470, height: 1120, fontSize: 106 },
  pt: { x: 2470, y: 3833, width: 470, height: 230, fontSize: 118 },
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
