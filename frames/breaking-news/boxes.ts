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

/** Saloon Girl, which the app ships, in print's charcoal. */
const type = {
  fontFamily: "Saloon Girl",
  color: "#332e2e",
  uppercase: true,
  fontWeight: "normal",
} as const;

export const boxes = {
  art: { x: 294, y: 844, width: 2681, height: 1692 },

  /** Beside the paper's name. The symbols are sized by the height. */
  mana: {
    x: 1400,
    y: 287,
    width: 1542,
    height: 156,
    fontSize: 39,
    shadow: false,
  },
  title: {
    x: 400,
    y: 571,
    width: 2464,
    height: 180,
    fontSize: 198,
    textAlign: "center",
    ...type,
  },
  type: { x: 404, y: 2654, width: 2144, height: 112, fontSize: 142, ...type },
  setSymbol: { x: 2580, y: 2622, width: 310, height: 172, align: "right" },
  rules: { x: 400, y: 2850, width: 2490, height: 1060, fontSize: 112.5 },

  /** Only drawn on cards that have power and toughness. */
  pt: {
    x: 2500,
    y: 3855,
    width: 430,
    height: 190,
    fontSize: 153,
    color: type.color,
  },

  /** The plate is cut to its visible part, which starts here. */
  ptImage: { x: 2452, y: 3813 },

  /** The artist line and set information along the bottom. */
  collectorInfo: {
    x: 333,
    y: 4010,
    width: 2200,
    height: 200,
    fontSize: 50,
    color: "white",
    letterSpacing: 7.5,
  },
} as const satisfies CardBoxes;

const planeswalkerBoxes = (abilitySize: number): CardBoxes => ({
  art: { x: 294, y: 844, width: 2681, height: 1584 },
  mana: boxes.mana,
  title: boxes.title,
  type: { ...boxes.type, y: 2545 },
  setSymbol: { ...boxes.setSymbol, y: 2513 },
  abilities: {
    x: 459,
    y: 2752,
    width: 2431,
    height: 1150,
    fontSize: abilitySize,
  },
  startingLoyalty: {
    x: 2547,
    y: 3815,
    width: 392,
    height: 242,
    fontSize: 130,
  },
  collectorInfo: boxes.collectorInfo,
});

export const twoAbilityBoxes = planeswalkerBoxes(112.5);
export const threeAbilityBoxes = planeswalkerBoxes(103.5);
export const fourAbilityBoxes = planeswalkerBoxes(84.375);
