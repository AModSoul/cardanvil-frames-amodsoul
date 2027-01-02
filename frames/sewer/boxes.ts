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
  art: { x: 0, y: 560, width: 3264, height: 1880 },
  mana: { x: 380, y: 332, width: 2530, height: 168, fontSize: 55 },
  title: {
    x: 398,
    y: 328,
    width: 2400,
    height: 176,
    fontSize: 101,
    color: "white",
    fontFamily: "Sewer Caps",
    fontWeight: "normal",
  },
  type: {
    x: 398,
    y: 2478,
    width: 2200,
    height: 176,
    fontSize: 91,
    color: "white",
    fontFamily: "Sewer Caps",
    fontWeight: "normal",
  },
  setSymbol: { x: 2564, y: 2482, width: 322, height: 172, align: "right" },
  rules: {
    x: 400,
    y: 2800,
    width: 2480,
    height: 1110,
    fontSize: 106,
    color: "white",
  },
  pt: {
    x: 2480,
    y: 3830,
    width: 440,
    height: 230,
    fontSize: 110,
    color: "white",
    fontFamily: "Sewer Caps",
    fontWeight: "normal",
  },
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
