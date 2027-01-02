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
  art: { x: 400, y: 580, width: 2470, height: 1880 },
  mana: { x: 383, y: 391, width: 2500, height: 168, fontSize: 55 },
  title: { x: 399, y: 377, width: 2450, height: 176, fontSize: 118 },
  type: { x: 398, y: 2503, width: 2250, height: 176, fontSize: 100.5 },
  setSymbol: { x: 2568, y: 2505, width: 330, height: 172, align: "right" },
  rules: {
    x: 400,
    y: 2800,
    width: 2470,
    height: 1110,
    fontSize: 112.5,
    color: "white",
  },
  pt: { x: 2453, y: 3843, width: 510, height: 230, fontSize: 121 },
  ptImage: { x: 2449, y: 3815 },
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
