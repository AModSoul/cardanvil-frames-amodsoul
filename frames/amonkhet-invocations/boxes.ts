import {
  type CardBoxes,
  type CollectorInfoLine,
  defaultCollectorInfoLines,
} from "@cardanvil/frame-kit";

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

/** The dark brown print cuts its words and symbols into the stone in. */
export const INK = "#24150e";

/**
 * The set's own alphabet, which the app ships. All in capitals, as the font only
 * spaces a capital evenly beside another.
 */
const carved = {
  fontFamily: "Invocation",
  uppercase: true,
  color: INK,
  textAlign: "center",
} as const;

const [{ elements: first }, { elements: second }] =
  defaultCollectorInfoLines as readonly [CollectorInfoLine, CollectorInfoLine];
const named = (...types: string[]) =>
  [...first, ...second].filter(({ type }) => types.includes(type));

/** The app's usual parts, shared out as print has them: the set beside the number. */
const collectorLines: readonly CollectorInfoLine[] = [
  {
    elements: [
      ...named("rarity", "cardNumber"),
      ...named("setCode", "separator", "language"),
      { type: "creatorName" },
    ],
    spacing: 10,
  },
  { elements: named("artistSymbol", "artist"), spacing: 10 },
];

export const boxes = {
  art: { x: 486, y: 762, width: 2284, height: 1606 },

  /** In a cartouche of its own, whose start moves with the cost: see `bracket`. */
  mana: {
    x: 1100,
    y: 370,
    width: 1806,
    height: 170,
    fontSize: 127.5,
    shadow: false,
  },
  title: { x: 352, y: 365, width: 2520, height: 180, fontSize: 138, ...carved },
  type: {
    x: 392,
    y: 2500,
    width: 2116,
    height: 180,
    fontSize: 136,
    fontWeight: "normal",
    ...carved,
  },
  /** Inside the small cartouche, where print cuts Amonkhet's own. */
  setSymbol: { x: 2722, y: 2522, width: 166, height: 136, align: "center" },
  rules: {
    x: 420,
    y: 2922,
    width: 2440,
    height: 850,
    fontSize: 97.5,
    fontFamily: "Shango Gothic",
    flavorFontFamily: "Shango Gothic",
    textAlign: "center",
    uppercase: true,
    color: INK,
    shadow: false,
  },

  /** One over the other on the plaque, only on cards that have them. */
  power: {
    x: 2718,
    y: 3588,
    width: 160,
    height: 160,
    fontSize: 118,
    color: INK,
  },
  toughness: {
    x: 2718,
    y: 3784,
    width: 160,
    height: 160,
    fontSize: 118,
    color: INK,
  },
  /** Not drawn, as the two above are: it is what the rules keep clear of. */
  pt: { x: 2680, y: 3540, width: 236, height: 540, fontSize: 118 },

  /** On the small plaque at the lower left, the artist on a line of their own. */
  collectorInfo: {
    x: 410,
    y: 3915,
    width: 870,
    height: 200,
    fontSize: 46,
    color: INK,
    letterSpacing: 6,
    lines: collectorLines,
  },
} as const satisfies CardBoxes;

/**
 * The end of the name's cartouche and the start of the cost's, drawn as one and
 * moved by the cost's width. It reaches 30 px under the cost's first symbol.
 */
export const BRACKET = { x: 30, y: 352 } as const;

/** What the power and toughness are on. Its art is drawn only where a card has them. */
export const PLAQUE = { x: 2700, y: 3556 } as const;
