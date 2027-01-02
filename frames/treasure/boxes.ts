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
  art: { x: 730, y: 546, width: 1812, height: 1812 },
  mana: { x: 383, y: 395, width: 2500, height: 168, fontSize: 55 },
  title: {
    x: 398,
    y: 381,
    width: 2450,
    height: 176,
    fontSize: 118.5,
    color: "white",
  },
  type: {
    x: 399,
    y: 2510,
    width: 2250,
    height: 176,
    fontSize: 101,
    color: "white",
  },
  setSymbol: { x: 2566, y: 2511, width: 330, height: 172, align: "right" },
  rules: {
    x: 402,
    y: 2800,
    width: 2470,
    height: 1110,
    fontSize: 112.5,
    color: "white",
  },
  pt: {
    x: 2445,
    y: 3840,
    width: 547,
    height: 230,
    fontSize: 118,
    color: "white",
  },
  ptImage: { x: 2445, y: 3822 },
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

/** With the carved window open. */
export const openBoxes = {
  art: { x: 644, y: 850, width: 2006, height: 1446 },
  mana: { x: 383, y: 395, width: 2500, height: 168, fontSize: 55 },
  title: {
    x: 398,
    y: 381,
    width: 2450,
    height: 176,
    fontSize: 118.5,
    color: "white",
  },
  type: {
    x: 399,
    y: 2510,
    width: 2250,
    height: 176,
    fontSize: 101,
    color: "white",
  },
  setSymbol: { x: 2566, y: 2511, width: 330, height: 172, align: "right" },
  rules: {
    x: 402,
    y: 2800,
    width: 2470,
    height: 1110,
    fontSize: 112.5,
    color: "white",
  },
  pt: {
    x: 2445,
    y: 3840,
    width: 547,
    height: 230,
    fontSize: 118,
    color: "white",
  },
  ptImage: { x: 2445, y: 3822 },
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
