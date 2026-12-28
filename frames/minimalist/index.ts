import { type Frame, type LayoutConfig } from "@cardanvil/frame-kit";

import {
  boxes,
  planeswalkerBoxes,
  planeswalkerTallBoxes,
  planeswalkerTwoAbilityBoxes,
  tokenBoxes,
} from "./boxes";
import trixStdBook from "./fonts/TrixStd-Book.otf";
import {
  PT_PALETTE,
  abilityDivider,
  gradients,
  loyaltyBadge,
  planeswalkerGradients,
  powerToughnessRow,
  rulesSlide,
  tintedImages,
} from "./paint";
import minus from "./planeswalker/minus.png";
import plus from "./planeswalker/plus.png";
import startingLoyalty from "./planeswalker/startingLoyalty.png";
import zero from "./planeswalker/zero.png";
import preview from "./preview.png";

/**
 * Minimalist: the art runs to every edge, and the text sits on a black fade
 * over it with a colored rule under the type line. Adapted from Trix Are For
 * Scoot's Minimalist Proxyshop template.
 *
 * There is no frame art at all — `base` is empty — so everything here is
 * painted: the fade and the rule (`gradients`), the P/T symbols
 * (`tintedImages`), and the text.
 */

/** Ring and glyph both in the mana's color — the app's Outline symbols. */
const MANA_COLORS = {
  W: "#fff7d6",
  U: "#26c7ff",
  B: "#b164ff",
  R: "#f13e35",
  G: "#1cf4a6",
  C: "#ccc2c1",
} as const;

const manaSymbols: LayoutConfig["manaSymbols"] = {
  style: "hollow",
  colors: MANA_COLORS,
  glyphColors: MANA_COLORS,
};

const regular: LayoutConfig = {
  boxes,
  frameAssets: { base: {} },
  gradients,
  tintedImages,
  rulesSlide,
  powerToughnessRow,
  manaSymbols,
};

/**
 * Planeswalkers, with the abilities over the art: no bands behind them. Each
 * badge is one white outline, painted in the card's color; see `paint.ts` for
 * the starting loyalty's. Four abilities draw them smaller, as the PSD does.
 */
const planeswalker: LayoutConfig = {
  boxes: planeswalkerBoxes,
  tallBoxes: planeswalkerTallBoxes,
  twoAbilityBoxes: planeswalkerTwoAbilityBoxes,
  frameAssets: {
    base: {},
    planeswalker: { plus, minus, zero, startingLoyalty },
  },
  gradients: planeswalkerGradients,
  tintedImages: [loyaltyBadge],
  manaSymbols,
  planeswalkerConfig: {
    abilitySpacing: 0.005,
    separatorHeight: 0,
    textPaddingX: 225,
    staticTextPaddingX: 201,
    textPaddingRight: 0,
    abilityBacking: false,
    abilityDivider,
    minFontSize: 55,
    badgeColor: { palette: PT_PALETTE },
    tallBadgeScale: 0.82,
    costFontSize: 128,
    // From the number's center to the badge's, whose point is part of it.
    plusBadgeOffsetY: -15,
    minusBadgeOffsetY: 16,
    zeroBadgeOffsetY: 0,
  },
};

export const minimalistFrame = {
  name: "Minimalist",
  description:
    "Full-art frame with a fading text area and outline mana. Adapted from Trix Are For Scoot's Minimalist Proxyshop template.",
  previewImage: preview,
  tags: ["Custom", "Full Art"],
  templateSettings: {
    ptSymbols: {
      type: "select",
      label: "P/T Symbols",
      helperText:
        "The sword and shield beside a creature's power and toughness, or None for a plain 2/2.",
      defaultValue: "Trix",
      options: ["Trix", "Portal", "None"],
    },
  },
  fonts: [
    {
      family: "Trix Std",
      src: trixStdBook,
      postScriptName: "TrixStd-Book",
    },
  ],
  config: {
    layouts: {
      /** Ordinary creatures, spells, artifacts and lands — most cards. */
      normal: regular,
      token: { ...regular, boxes: tokenBoxes },
      normal_planeswalker: planeswalker,
    },
  },
} as const satisfies Frame;
