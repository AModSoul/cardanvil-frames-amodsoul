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

/** Every word on the card is in these capitals, in the computer's orange or, on a colored bar, near black. */
const letters = {
  fontFamily: "Starship Caps",
  fontWeight: "normal",
  uppercase: true,
  color: "#fa9a2c",
} as const;
const INK = "#231c1f";

export const boxes = {
  art: { x: 238, y: 671, width: 2782, height: 1658 },
  mana: {
    x: 583,
    y: 307,
    width: 2374,
    height: 198,
    fontSize: 60,
    shadow: false,
  },
  title: {
    x: 583,
    y: 315,
    width: 2350,
    height: 180,
    fontSize: 163,
    ...letters,
  },
  type: {
    x: 636,
    y: 2470,
    width: 2080,
    height: 160,
    fontSize: 116,
    letterSpacing: -2,
    ...letters,
    color: INK,
  },
  setSymbol: { x: 2560, y: 2470, width: 311, height: 170, align: "right" },
  rules: {
    x: 583,
    y: 2680,
    width: 2350,
    height: 1180,
    fontSize: 111,
    lineSpacing: 0.93,
    flavorFontFamily: "Starship Caps",
    ...letters,
  },
  pt: {
    x: 2520,
    y: 3860,
    width: 468,
    height: 172,
    fontSize: 129,
    letterSpacing: -6,
    ...letters,
    color: INK,
  },
  /** The plate is cut to its visible part, which starts here. */
  ptImage: { x: 2445, y: 3829 },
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

/** The dual lands (TRK 392-401): art down to a bar with the type line, and no rules text. */
export const fullArtBoxes = {
  art: { x: 242, y: 671, width: 2781, height: 2876 },
  mana: boxes.mana,
  title: boxes.title,
  type: {
    x: 587,
    y: 3688,
    width: 2090,
    height: 180,
    fontSize: 163,
    ...letters,
  },
  setSymbol: { x: 2560, y: 3696, width: 313, height: 174, align: "right" },
  collectorInfo: boxes.collectorInfo,
} as const satisfies CardBoxes;
