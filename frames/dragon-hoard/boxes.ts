import { type CardBoxes } from "@cardanvil/frame-kit";

import wrapMask from "./base/masks/wrapMask.png";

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
  /** The window your art shows through. The placeholder frames are transparent here. */
  art: { x: 0, y: 0, width: 3264, height: 2450 },

  mana: { x: 370, y: 410, width: 2536, height: 177, fontSize: 55 },
  title: { x: 390, y: 420, width: 2540, height: 172, fontSize: 120 },
  type: {
    x: 410,
    y: 2494,
    width: 2500,
    height: 170,
    fontSize: 100,
    color: "white",
  },

  setSymbol: { x: 2515, y: 2490, width: 300, height: 175 },

  /**
   * Shaped text: the opaque pixels of this PNG are where rules text may go. It is not the
   * paper's own outline but the curve print's lines start and end on, a little inside it.
   */
  rules: {
    x: 240,
    y: 2735,
    width: 2760,
    height: 1200,
    fontSize: 112.5,
    mask: wrapMask,
    // Print sets it from the left, each line starting at the box's curved edge.
    textAlign: "left",
  },

  /** Only drawn on cards that have power and toughness. */
  pt: {
    x: 2456,
    y: 3826,
    width: 515,
    height: 271,
    fontSize: 116,
    color: "white",
  },

  /** Where the plate is painted: its art is cut to the plate. */
  ptImage: { x: 2458, y: 3829 },

  /** The artist line and set information along the bottom. */
  collectorInfo: {
    x: 333,
    y: 4019,
    width: 2200,
    height: 200,
    fontSize: 53,
    color: "white",
  },
};
