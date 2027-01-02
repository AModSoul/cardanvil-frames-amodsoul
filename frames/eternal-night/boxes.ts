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
  art: { x: 312, y: 336, width: 2640, height: 3650 },
  mana: { x: 402, y: 393, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 394,
    y: 381,
    width: 2450,
    height: 176,
    fontSize: 119.5,
    color: "white",
  },
  type: {
    x: 391,
    y: 2512,
    width: 2200,
    height: 176,
    fontSize: 101.5,
    color: "white",
  },
  setSymbol: { x: 2520, y: 2513, width: 372, height: 173, align: "right" },
  rules: {
    x: 400,
    y: 2770,
    width: 2464,
    height: 1160,
    fontSize: 112.5,
    color: "white",
  },
  pt: {
    x: 2456,
    y: 3845,
    width: 492,
    height: 230,
    fontSize: 118,
    color: "white",
  },
  ptImage: { x: 2398, y: 3820 },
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

/** The front of a transforming card: the name starts past the sun. */
export const sunBoxes = {
  art: { x: 312, y: 336, width: 2640, height: 3650 },
  mana: { x: 402, y: 393, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 623,
    y: 381,
    width: 2221,
    height: 176,
    fontSize: 119.5,
    color: "white",
  },
  type: {
    x: 391,
    y: 2512,
    width: 2200,
    height: 176,
    fontSize: 101.5,
    color: "white",
  },
  setSymbol: { x: 2520, y: 2513, width: 372, height: 173, align: "right" },
  rules: {
    x: 400,
    y: 2770,
    width: 2464,
    height: 1160,
    fontSize: 112.5,
    color: "white",
  },
  pt: {
    x: 2456,
    y: 3845,
    width: 492,
    height: 230,
    fontSize: 118,
    color: "white",
  },
  ptImage: { x: 2398, y: 3820 },
  flipsidePt: {
    x: 2564,
    y: 3655,
    width: 330,
    height: 120,
    fontSize: 92,
    color: "#a7a5a8",
    textAlign: "right",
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

/** Its back, past the moon. */
export const moonBoxes = {
  art: { x: 312, y: 336, width: 2640, height: 3650 },
  mana: { x: 402, y: 393, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 623,
    y: 381,
    width: 2221,
    height: 176,
    fontSize: 119.5,
    color: "white",
  },
  type: {
    x: 391,
    y: 2512,
    width: 2200,
    height: 176,
    fontSize: 101.5,
    color: "white",
  },
  setSymbol: { x: 2520, y: 2513, width: 372, height: 173, align: "right" },
  rules: {
    x: 400,
    y: 2770,
    width: 2464,
    height: 1160,
    fontSize: 112.5,
    color: "white",
  },
  pt: {
    x: 2456,
    y: 3845,
    width: 492,
    height: 230,
    fontSize: 118,
    color: "white",
  },
  ptImage: { x: 2398, y: 3820 },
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
