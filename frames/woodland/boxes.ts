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
export const boxes: CardBoxes = {
  /** The window between the name bar and the type bar, under their leaves. */
  art: { x: 0, y: 580, width: 3264, height: 1910 },

  mana: { x: 370, y: 379, width: 2520, height: 177, fontSize: 55 },
  title: {
    x: 400,
    y: 384,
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
  setSymbol: { x: 2580, y: 2502, width: 300, height: 177, align: "right" },
  rules: { x: 406, y: 2768, width: 2450, height: 1160, fontSize: 112.5 },

  /** Only drawn on cards that have power and toughness. */
  pt: { x: 2437, y: 3815, width: 530, height: 260, fontSize: 118 },

  /** The plates are cut to their visible part, which starts here. */
  ptImage: { x: 2205, y: 3824 },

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
};
