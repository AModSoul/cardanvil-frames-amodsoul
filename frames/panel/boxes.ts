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
  art: { x: 0, y: 330, width: 3264, height: 3530 },
  mana: { x: 380, y: 350, width: 2540, height: 168, fontSize: 55 },
  title: {
    x: 320,
    y: 340,
    width: 2350,
    height: 176,
    fontSize: 103,
    fontFamily: "Panel Heading",
    fontWeight: "normal",
    color: "white",
    uppercase: true,
  },
  type: {
    x: 319,
    y: 2436,
    width: 2340,
    height: 176,
    fontSize: 101.5,
    fontFamily: "Panel Heading",
    fontWeight: "normal",
    color: "white",
    uppercase: true,
  },
  setSymbol: { x: 2608, y: 2440, width: 326, height: 166, align: "right" },
  rules: {
    x: 400,
    y: 2790,
    width: 2470,
    height: 1130,
    fontSize: 92,
    fontFamily: "Panel Text",
    flavorFontFamily: "Panel Text",
    color: "#1c1c1a",
    uppercase: true,
  },
  pt: {
    x: 2508,
    y: 3818,
    width: 504,
    height: 256,
    fontSize: 112,
    fontFamily: "Panel Heading",
    fontWeight: "normal",
    color: "white",
    uppercase: true,
  },
  ptImage: { x: 2490, y: 3800 },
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

/** A Saga's: its type line is at the foot, and its chapters are on a note card. */
export const sagaBoxes = {
  art: { x: 0, y: 330, width: 3264, height: 3530 },
  mana: { x: 380, y: 350, width: 2540, height: 168, fontSize: 55 },
  title: {
    x: 320,
    y: 340,
    width: 2350,
    height: 176,
    fontSize: 103,
    fontFamily: "Panel Heading",
    fontWeight: "normal",
    color: "white",
    uppercase: true,
  },
  type: {
    x: 319,
    y: 3669,
    width: 2340,
    height: 176,
    fontSize: 101.5,
    fontFamily: "Panel Heading",
    fontWeight: "normal",
    color: "white",
    uppercase: true,
  },
  setSymbol: { x: 2608, y: 3673, width: 326, height: 166, align: "right" },
  pt: {
    x: 2508,
    y: 3818,
    width: 504,
    height: 256,
    fontSize: 112,
    fontFamily: "Panel Heading",
    fontWeight: "normal",
    color: "white",
    uppercase: true,
  },
  ptImage: { x: 2490, y: 3800 },
  abilities: {
    x: 1786,
    y: 684,
    width: 1164,
    height: 2812,
    fontSize: 84,
    fontFamily: "Panel Text",
    flavorFontFamily: "Panel Text",
    color: "#1c1c1a",
    uppercase: true,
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
