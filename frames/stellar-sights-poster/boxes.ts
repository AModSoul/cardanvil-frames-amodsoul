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
  /** The whole card down to the foot, which is solid. */
  art: { x: 0, y: 0, width: 3264, height: 4030 },

  /** The name and the type are the panel's first two lines. */
  mana: { x: 370, y: 2694, width: 2536, height: 177, fontSize: 55 },
  title: {
    x: 392,
    y: 2707,
    width: 2474,
    height: 172,
    fontSize: 120,
    color: "white",
  },
  type: {
    x: 396,
    y: 2869,
    width: 2470,
    height: 144,
    fontSize: 101,
    color: "white",
  },

  /** Print has no set symbol in this frame. Shown, it ends the type line. */
  setSymbol: { x: 2590, y: 2854, width: 300, height: 175 },

  /** Print sets this frame's rules smaller than M15's, at 100 against 112.5. */
  rules: {
    x: 405,
    y: 2995,
    width: 2445,
    height: 945,
    fontSize: 100,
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
  ptImage: { x: 2444, y: 3826 },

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
