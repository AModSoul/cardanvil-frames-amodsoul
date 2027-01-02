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
  /** Down to the foot of the text box: the name bar and the box are see-through. */
  art: { x: 0, y: 0, width: 3264, height: 3990 },

  mana: { x: 370, y: 2672, width: 2536, height: 177, fontSize: 55 },
  title: {
    x: 355,
    y: 2676,
    width: 2470,
    height: 172,
    fontSize: 120,
    color: "white",
    fontFamily: "Magic Fomalhaut",
  },
  /** The type is the text box's first line. */
  type: {
    x: 400,
    y: 2958,
    width: 2440,
    height: 144,
    fontSize: 101,
    color: "white",
  },

  /** Print has no set symbol in this frame. Shown, it ends the type line. */
  setSymbol: { x: 2560, y: 2943, width: 300, height: 175 },

  rules: {
    x: 405,
    y: 3105,
    width: 2445,
    height: 840,
    fontSize: 112.5,
    color: "white",
  },

  /** Only drawn on cards that have power and toughness. */
  pt: {
    x: 2440,
    y: 3822,
    width: 530,
    height: 260,
    fontSize: 118,
    color: "white",
  },

  /** The plates are cut to their visible part, which starts here. */
  ptImage: { x: 2448, y: 3829 },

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
