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
  /** The art window: the full width of the sheet, from under the name bar to the type line. */
  art: { x: 0, y: 634, width: 3264, height: 1762 },

  mana: { x: 370, y: 370, width: 2536, height: 177, fontSize: 55 },
  title: { x: 396, y: 383, width: 2534, height: 172, fontSize: 120 },
  type: { x: 396, y: 2523.5, width: 2494, height: 144, fontSize: 101 },

  setSymbol: { x: 2590, y: 2505, width: 300, height: 175 },

  rules: { x: 405, y: 2749, width: 2476, height: 1190, fontSize: 112.5 },

  /** Only drawn on cards that have power and toughness. */
  pt: { x: 2440, y: 3822, width: 530, height: 260, fontSize: 118 },

  /** The plates are cut to their visible part, which starts here. */
  ptImage: { x: 2457, y: 3824 },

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
