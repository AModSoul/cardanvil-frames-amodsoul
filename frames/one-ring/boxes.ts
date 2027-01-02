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
  /** The square round the ring, down to the type bar. */
  art: { x: 430, y: 600, width: 2416, height: 1828 },

  mana: { x: 370, y: 373, width: 2520, height: 177, fontSize: 55 },
  title: {
    x: 400,
    y: 373,
    width: 2490,
    height: 172,
    fontSize: 120,
    color: "white",
  },
  type: {
    x: 398,
    y: 2523,
    width: 2300,
    height: 144,
    fontSize: 100,
    color: "white",
  },
  setSymbol: { x: 2580, y: 2507, width: 300, height: 177, align: "right" },
  rules: { x: 403, y: 2761, width: 2470, height: 1180, fontSize: 112.5 },

  /** Only drawn on cards that have power and toughness. */
  pt: {
    x: 2450,
    y: 3815,
    width: 514,
    height: 260,
    fontSize: 118,
    color: "white",
  },
  ptImage: { x: 2422, y: 3815 },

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
