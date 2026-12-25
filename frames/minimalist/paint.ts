import {
  type Gradient,
  type PowerToughnessRow,
  type RulesSlide,
  type TintedImage,
  opacityStopsFrom,
} from "@cardanvil/frame-kit";

import startingLoyalty from "./planeswalker/startingLoyalty.png";
import portalShield from "./pt/portal/shield.svg";
import portalSword from "./pt/portal/sword.svg";
import trixShield from "./pt/trix/shield.svg";
import trixSword from "./pt/trix/sword.svg";

/**
 * Everything painted over the art. All of it is measured from Trix Are For
 * Scoot's Minimalist PSD (2192 x 2992) and scaled to the 3264 x 4440 sheet by
 * lining up the two card faces.
 */

/** The hairline's colors, from the PSD's pinline layers. */
const HAIRLINE_PALETTE = {
  w: "#fff7d6",
  u: "#26c7ff",
  b: "#b164ff",
  r: "#ee3d34",
  g: "#1cf4a6",
  m: "#ffdf8a",
  a: "#c0fffa",
  c: "#c0fffa",
  l: "#d9c272",
  v: "#6f533d",
} as const;

/** The P/T symbols' and loyalty badges' colors, from the PSD's PT Box layers. */
export const PT_PALETTE = {
  ...HAIRLINE_PALETTE,
  r: "#ef3827",
  m: "#ecd379",
  l: "#ecd379",
  v: "#c5793c",
} as const;

/**
 * The black fade behind the text, from the PSD's `Blurred Background` layer:
 * a slow start and a long tail, never quite opaque. Matches it within 2/255.
 * Moves with the type line, from y 1592 on an unslid card.
 */
const fade: Gradient = {
  x: 0,
  y: -1293,
  width: 3264,
  height: 3231,
  color: "#000000",
  opacity: opacityStopsFrom((t) => (253 / 255) * (1 - (1 - t * t) ** 8)),
  anchor: "type",
};

/** Where the hairline runs, and where its fade towards the ends is centered. */
const HAIRLINE = { x: 293, width: 2668, peak: 1710, reach: 1951 };

/**
 * The rule under the type line, in the card's colors — two or three side by
 * side — fading towards both ends as the PSD's pinline mask does (within
 * 2.4/255). Moves with the type line, from y 3008 on an unslid card.
 */
const hairline: Gradient = {
  x: HAIRLINE.x,
  y: 123,
  width: HAIRLINE.width,
  height: 9,
  direction: "horizontal",
  color: { palette: HAIRLINE_PALETTE, maxParts: 3, blend: 100 },
  opacity: opacityStopsFrom(
    (t) =>
      1 -
      (Math.abs(HAIRLINE.x + t * HAIRLINE.width - HAIRLINE.peak) /
        HAIRLINE.reach) **
        1.288,
  ),
  anchor: "type",
};

/**
 * Anchored to the type line, so they follow it wherever it goes: down a
 * rules slide, and to each planeswalker's header.
 */
export const gradients: readonly Gradient[] = [fade, hairline];

/**
 * The shading behind a planeswalker's text, from the planeswalker PSD's
 * `Bottom Shading` layer, within 1.3/255: lighter than a card's fade, so the
 * art shows through to the bottom. It stays put whatever the abilities, as
 * the PSD's does.
 */
const planeswalkerShading: Gradient = {
  x: 0,
  y: 2052,
  width: 3264,
  height: 2388,
  color: "#000000",
  opacity: [
    { at: 0, opacity: 0 },
    { at: 0.046, opacity: 0.093 },
    { at: 0.152, opacity: 0.348 },
    { at: 0.215, opacity: 0.477 },
    { at: 0.279, opacity: 0.575 },
    { at: 0.33, opacity: 0.627 },
    { at: 0.38, opacity: 0.657 },
    { at: 0.455, opacity: 0.668 },
    { at: 0.534, opacity: 0.657 },
    { at: 0.588, opacity: 0.639 },
    { at: 1, opacity: 0.639 },
  ],
};

/** A planeswalker's: its own shading, and the same hairline. */
export const planeswalkerGradients: readonly Gradient[] = [
  planeswalkerShading,
  hairline,
];

/** Where a planeswalker's ability dividers run, and where their fade is centered. */
const DIVIDER = { x: 356, width: 2588, peak: 1650, reach: 1294 };

/**
 * The rule between two abilities: the hairline's colors, fainter and fading
 * sooner, as the PSD's dividers are (measured from its exports). Centered on
 * where the abilities meet.
 */
export const abilityDivider: Gradient = {
  x: DIVIDER.x,
  y: -4,
  width: DIVIDER.width,
  height: 9,
  direction: "horizontal",
  color: { palette: HAIRLINE_PALETTE, maxParts: 3, blend: 100 },
  opacity: opacityStopsFrom(
    (t) =>
      0.76 *
      (1 -
        (Math.abs(DIVIDER.x + t * DIVIDER.width - DIVIDER.peak) /
          DIVIDER.reach) **
          1.8),
  ),
};

/**
 * The badge the starting loyalty sits on, in the card's color. Where the
 * PSD has it, the same on every planeswalker.
 */
export const loyaltyBadge: TintedImage = {
  src: startingLoyalty,
  x: 2545,
  y: 3869,
  width: 454,
  height: 280,
  color: { palette: PT_PALETTE },
};

/**
 * Power and toughness laid out from the right edge, so a wider number moves
 * everything left of it. These put a one-digit card where the PSD has it.
 */
export const powerToughnessRow: PowerToughnessRow = {
  right: 2869,
  gap: 15,
  spacing: 76,
};

/** The sword sits a little further from the power than the row's `gap`, as in the PSD. */
const SWORD_NUDGE = 5;

/** A P/T symbol of one set: the sword in a two-color card's first color, the shield in its second. */
function ptSymbol(
  set: "Trix" | "Portal",
  slot: "power" | "toughness",
  src: string,
  bounds: { y: number; width: number; height: number },
): TintedImage {
  return {
    src,
    x: slot === "power" ? SWORD_NUDGE : 0,
    ...bounds,
    color: {
      palette: PT_PALETTE,
      maxParts: 2,
      part: slot === "power" ? 0 : 1,
    },
    ptSlot: slot,
    showWith: "powerToughness",
    when: { settings: { ptSymbols: set } },
  };
}

/**
 * The P/T symbols, both sets, each drawn when the "P/T Symbols" setting picks
 * it. The Trix pair is the PSD's own; the narrower, taller Portal pair sits in
 * the same row, centered on the digits as they draw (y 4089). "None" draws
 * neither, and the row prints a plain P/T.
 */
export const tintedImages: readonly TintedImage[] = [
  ptSymbol("Trix", "power", trixSword, { y: 4035, width: 113, height: 110 }),
  ptSymbol("Trix", "toughness", trixShield, {
    y: 4033,
    width: 106,
    height: 117,
  }),
  ptSymbol("Portal", "power", portalSword, {
    y: 4028,
    width: 70,
    height: 122,
  }),
  ptSymbol("Portal", "toughness", portalShield, {
    y: 4028,
    width: 71,
    height: 122,
  }),
];

/**
 * Short rules text moves the text block down to show more art, as the
 * Proxyshop template does: the room it leaves, less 60 PSD px, in steps of
 * 100 PSD px up to four.
 */
export const rulesSlide: RulesSlide = {
  padding: 89,
  step: 148,
  maxSteps: 4,
  boxes: ["mana", "title", "type", "setSymbol"],
};
