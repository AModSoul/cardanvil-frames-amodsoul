import { type CardBoxes, type TextBox } from "@cardanvil/frame-kit";

/**
 * Where everything sits on the card.
 *
 * Absolute pixels on a 3264 x 4440 canvas — the full printed sheet *including
 * bleed*, 2.72 x 3.7 in at 1200 DPI. The card face inside it is 63 x 88 mm,
 * leaving roughly 3 mm of bleed on every edge, so `y: 0` is above the top of
 * the card rather than at it.
 *
 * `fontSize` is in points, not pixels; the renderer converts.
 *
 * Measured from Trix Are For Scoot's Minimalist PSD (2192 x 2992) and scaled
 * by lining up the two card faces: x' = 143.8 + (x - 91) * 1.481,
 * y' = 141.2 + (y - 89) * 1.477.
 */

/** The PSD's drop shadow on the name, type line and P/T: down and right, soft. */
const shadow = {
  shadow: true,
  shadowOffsetX: 4,
  shadowOffsetY: 4,
  shadowBlur: 6,
} as const;

/** The type line takes the card's color; gold where no other rule applies. */
const typeLineColors: TextBox["overrides"] = [
  { when: { frameColor: "w" }, style: { color: "#fff7d6" } },
  { when: { frameColor: "u" }, style: { color: "#26c7ff" } },
  { when: { frameColor: "b" }, style: { color: "#b164ff" } },
  { when: { frameColor: "r" }, style: { color: "#f13e35" } },
  { when: { frameColor: "g" }, style: { color: "#1cf4a6" } },
  { when: { frameColor: "l" }, style: { color: "#ffa55f" } },
  { when: { frameColor: ["a", "c", "v"] }, style: { color: "#c0fffa" } },
];

export const boxes = {
  /** The art runs to every edge; the text is painted over it. */
  art: { x: 0, y: 0, width: 3264, height: 4440 },

  /** Left-aligned on a line of its own above the name. */
  mana: {
    x: 274,
    y: 2544,
    width: 1500,
    height: 173,
    fontSize: 45,
    textAlign: "left",
    shadow: false,
  },
  title: {
    x: 284,
    y: 2729,
    width: 2600,
    height: 165,
    fontSize: 118,
    color: "white",
    ...shadow,
  },
  type: {
    x: 290,
    y: 2885,
    width: 2590,
    height: 110,
    fontSize: 71,
    fontFamily: "Trix Std",
    letterSpacing: 9.7,
    color: "#ecd379",
    ...shadow,
    overrides: typeLineColors,
  },

  /** Not in the PSD. Centered on the type line and ending where the P/T row does. */
  setSymbol: { x: 2589, y: 2880, width: 280, height: 110 },

  rules: {
    x: 374,
    y: 3038,
    width: 2516,
    height: 982,
    fontSize: 75,
    color: "white",
  },

  /**
   * Each beside its symbol, not as one "P/T". `powerToughnessRow` works out
   * their `x` and `width` from the numbers; these give the rest.
   */
  power: {
    x: 2530,
    y: 4042,
    width: 115,
    height: 115,
    fontSize: 99,
    color: "white",
    ...shadow,
  },
  toughness: {
    x: 2790,
    y: 4042,
    width: 115,
    height: 115,
    fontSize: 99,
    color: "white",
    ...shadow,
  },

  /**
   * The artist line and set information, on the fade at the bottom. Stops
   * short of the longest P/T row, which reaches x 2100 at three digits each.
   */
  collectorInfo: {
    x: 292,
    y: 4072,
    width: 1658,
    height: 206,
    fontSize: 50,
    color: "white",
    letterSpacing: 5,
    outlineColor: "black",
    outlineWidth: 9,
    overrides: [],
  },
} satisfies CardBoxes;

/** Tokens have no mana cost; the name sits where it does on a card. */
export const tokenBoxes: CardBoxes = boxes;

/**
 * A planeswalker's header: a card's unslid one moved `shift` px down. The PSD
 * raises it 160 px for three or four abilities and lowers it 130 px for two;
 * the fade and hairline, anchored to the type line, go with it.
 */
function planeswalkerHeader(shift: number) {
  const moved = <B extends { y: number }>(box: B): B => ({
    ...box,
    y: box.y + shift,
  });
  return {
    mana: moved(boxes.mana),
    title: moved(boxes.title),
    type: moved(boxes.type),
    setSymbol: moved(boxes.setSymbol),
  };
}

/**
 * The abilities, from just under the hairline below `type` to where the PSD's
 * last section ends, above the footer. The badges end 138 px into the box,
 * which puts them where the PSD has them.
 */
function abilitiesUnder(type: { y: number }, fontSize: number): TextBox {
  const y = type.y + 137;
  return { x: 489, y, width: 2421, height: 3990 - y, fontSize, color: "white" };
}

const header = planeswalkerHeader(-160);
const twoAbilityHeader = planeswalkerHeader(130);

/** What every planeswalker shares, whatever its header. */
const planeswalkerShared = {
  art: boxes.art,
  /** Centered on the loyalty badge (`loyaltyBadge` in `paint.ts`). */
  startingLoyalty: {
    x: 2545,
    y: 3880,
    width: 455,
    height: 279,
    fontSize: 165,
    color: "white",
  },
  collectorInfo: boxes.collectorInfo,
};

/** Planeswalkers with three abilities. */
export const planeswalkerBoxes: CardBoxes = {
  ...planeswalkerShared,
  ...header,
  abilities: abilitiesUnder(header.type, 72),
};

/** Four abilities: the same boxes, the text a little smaller. */
export const planeswalkerTallBoxes: CardBoxes = {
  ...planeswalkerBoxes,
  abilities: abilitiesUnder(header.type, 70),
};

/** Two abilities: the header lower, and the abilities under it. */
export const planeswalkerTwoAbilityBoxes: CardBoxes = {
  ...planeswalkerShared,
  ...twoAbilityHeader,
  abilities: abilitiesUnder(twoAbilityHeader.type, 72),
};
