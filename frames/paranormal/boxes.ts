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
  art: { x: 366, y: 608, width: 2372, height: 1804 },
  mana: { x: 380, y: 342, width: 2505, height: 168, fontSize: 55 },
  title: {
    x: 395,
    y: 322,
    width: 2400,
    height: 176,
    fontSize: 119,
    color: "white",
  },
  type: {
    x: 395,
    y: 2506,
    width: 2250,
    height: 176,
    fontSize: 100,
    color: "white",
  },
  setSymbol: { x: 2597, y: 2521, width: 325, height: 159, align: "right" },
  rules: {
    x: 400,
    y: 2790,
    width: 2470,
    height: 1120,
    fontSize: 106,
    color: "white",
  },
  pt: {
    x: 2470,
    y: 3803,
    width: 480,
    height: 290,
    fontSize: 118,
    color: "white",
  },
  ptImage: { x: 2446, y: 3766 },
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
