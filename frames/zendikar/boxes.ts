import { type CardBoxes } from "@cardanvil/frame-kit";

/** Cards whose bars are too light for white words. */
const PALE = ["w", "a", "c"] as const;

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
  art: { x: 255, y: 255, width: 2750, height: 3605 },
  mana: { x: 402, y: 402, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 394,
    y: 384,
    width: 2450,
    height: 176,
    fontSize: 119.5,
    color: "white",
    overrides: [{ when: { pinlines: PALE }, style: { color: "black" } }],
  },
  type: {
    x: 391,
    y: 2512,
    width: 2250,
    height: 176,
    fontSize: 101.5,
    color: "white",
    overrides: [{ when: { pinlines: PALE }, style: { color: "black" } }],
  },
  setSymbol: { x: 2562, y: 2513, width: 330, height: 173, align: "right" },
  rules: {
    x: 400,
    y: 2770,
    width: 2464,
    height: 1180,
    fontSize: 112.5,
    color: "white",
  },
  pt: {
    x: 2451,
    y: 3829,
    width: 492,
    height: 230,
    fontSize: 118,
    color: "white",
    overrides: [
      { when: { frameColor: ["w", "a", "c", "v"] }, style: { color: "black" } },
    ],
  },
  ptImage: { x: 2400, y: 3803 },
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

/** A modal card's front: the name starts past the diamond, and the rules stop above the tab. */
export const modalBoxes = {
  art: { x: 255, y: 255, width: 2750, height: 3605 },
  mana: { x: 402, y: 402, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 611,
    y: 384,
    width: 2210,
    height: 176,
    fontSize: 119.5,
    color: "white",
    overrides: [{ when: { pinlines: PALE }, style: { color: "black" } }],
  },
  type: {
    x: 391,
    y: 2512,
    width: 2250,
    height: 176,
    fontSize: 101.5,
    color: "white",
    overrides: [{ when: { pinlines: PALE }, style: { color: "black" } }],
  },
  setSymbol: { x: 2562, y: 2513, width: 330, height: 173, align: "right" },
  rules: {
    x: 400,
    y: 2770,
    width: 2464,
    height: 1040,
    fontSize: 112.5,
    color: "white",
  },
  pt: {
    x: 2451,
    y: 3829,
    width: 492,
    height: 230,
    fontSize: 118,
    color: "white",
    overrides: [
      { when: { frameColor: ["w", "a", "c", "v"] }, style: { color: "black" } },
    ],
  },
  ptImage: { x: 2400, y: 3803 },
  flipsideType: {
    x: 350,
    y: 3830,
    width: 700,
    height: 160,
    fontSize: 70,
    color: "white",
  },
  flipsideManaCost: {
    x: 400,
    y: 3855,
    width: 1020,
    height: 110,
    fontSize: 20,
    color: "white",
    textAlign: "right",
    shadow: false,
  },
  flipsideRules: {
    x: 400,
    y: 3855,
    width: 1020,
    height: 110,
    fontSize: 70,
    color: "white",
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

/** Its back, whose tab is pale. */
export const modalBackBoxes = {
  art: { x: 255, y: 255, width: 2750, height: 3605 },
  mana: { x: 402, y: 402, width: 2506, height: 168, fontSize: 55 },
  title: {
    x: 611,
    y: 384,
    width: 2210,
    height: 176,
    fontSize: 119.5,
    color: "white",
    overrides: [{ when: { pinlines: PALE }, style: { color: "black" } }],
  },
  type: {
    x: 391,
    y: 2512,
    width: 2250,
    height: 176,
    fontSize: 101.5,
    color: "white",
    overrides: [{ when: { pinlines: PALE }, style: { color: "black" } }],
  },
  setSymbol: { x: 2562, y: 2513, width: 330, height: 173, align: "right" },
  rules: {
    x: 400,
    y: 2770,
    width: 2464,
    height: 1040,
    fontSize: 112.5,
    color: "white",
  },
  pt: {
    x: 2451,
    y: 3829,
    width: 492,
    height: 230,
    fontSize: 118,
    color: "white",
    overrides: [
      { when: { frameColor: ["w", "a", "c", "v"] }, style: { color: "black" } },
    ],
  },
  ptImage: { x: 2400, y: 3803 },
  flipsideType: {
    x: 350,
    y: 3830,
    width: 700,
    height: 160,
    fontSize: 70,
    color: "black",
  },
  flipsideManaCost: {
    x: 400,
    y: 3855,
    width: 1020,
    height: 110,
    fontSize: 20,
    color: "white",
    textAlign: "right",
    shadow: false,
  },
  flipsideRules: {
    x: 400,
    y: 3855,
    width: 1020,
    height: 110,
    fontSize: 70,
    color: "black",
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
