import { type CardBoxes } from "@cardanvil/frame-kit";

import rulesWrap from "./masks/rulesWrap.png";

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
  /** The lens. Its lower edge lies under the glass of the type bar and the text box. */
  art: { x: 250, y: 100, width: 2765, height: 2765 },

  mana: { x: 370, y: 370, width: 2536, height: 177, fontSize: 55 },
  title: {
    x: 396,
    y: 383,
    width: 2534,
    height: 172,
    fontSize: 120,
    color: "white",
  },
  /** Stops short of the small lens. */
  type: {
    x: 396,
    y: 2523.5,
    width: 2064,
    height: 144,
    fontSize: 101,
    color: "white",
  },

  /** In the small lens at the end of the type bar. */
  setSymbol: { x: 2619, y: 2498, width: 300, height: 196, align: "center" },

  /**
   * The small lens overlaps the text box's top right corner, and the first lines stop short of
   * it: the mask is the box less the lens. The app keeps text 40 px inside a shape, so box and
   * mask are 40 px larger all round than the text area, which is M15's.
   */
  rules: {
    x: 365,
    y: 2709,
    width: 2556,
    height: 1270,
    fontSize: 112.5,
    color: "white",
    mask: rulesWrap,
    // A shaped box centers its lines unless it says otherwise.
    textAlign: "left",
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
  ptImage: { x: 2428, y: 3813 },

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
