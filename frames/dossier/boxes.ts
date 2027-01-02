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
  /** The square round the picture, which lies a little askew. */
  art: { x: 298, y: 676, width: 2612, height: 1698 },

  /** Left of the clip. */
  mana: {
    x: 370,
    y: 390,
    width: 2442,
    height: 177,
    fontSize: 55,
    shadow: false,
  },
  title: { x: 400, y: 373, width: 2400, height: 172, fontSize: 120 },
  type: { x: 398, y: 2518, width: 2300, height: 144, fontSize: 100 },
  setSymbol: { x: 2590, y: 2502, width: 300, height: 177, align: "right" },
  rules: {
    x: 403,
    y: 2761,
    width: 2470,
    height: 1180,
    fontSize: 106,
    fontFamily: "Special Elite",
    flavorFontFamily: "Special Elite",
  },

  /** Only drawn on cards that have power and toughness. */
  pt: { x: 2450, y: 3800, width: 500, height: 260, fontSize: 118 },

  /** The tag is cut to its visible part and its shadow, which start here. */
  ptImage: { x: 2424, y: 3769 },

  /** The artist line and set information along the bottom. */
  collectorInfo: {
    x: 333,
    y: 4015,
    width: 2100,
    height: 200,
    fontSize: 50,
    color: "white",
    letterSpacing: 7.5,
  },
} as const satisfies CardBoxes;
