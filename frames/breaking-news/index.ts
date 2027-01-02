import {
  FRAME_COLORS,
  type Frame,
  type LayoutConfig,
} from "@cardanvil/frame-kit";

import * as base from "./base";
import {
  boxes,
  fourAbilityBoxes,
  threeAbilityBoxes,
  twoAbilityBoxes,
} from "./boxes";
import * as crown from "./crown";
import { MASTHEAD, mastheads } from "./masthead";
import * as badges from "./planeswalker/badges";
import * as walker from "./planeswalker/base";
import preview from "./preview.png";
import { pt } from "./pt";
import { splitLayoutConfig } from "./split/config";

/** Print's symbols are inverted: pale on a dark disc. */
const PAPER = "#e9e3df";
const manaSymbols: LayoutConfig["manaSymbols"] = {
  colors: {
    W: "#8b7b5b",
    U: "#006a96",
    B: "#2f2b2d",
    R: "#7b2016",
    G: "#1f6a35",
    C: "#3d3639",
  },
  glyphColors: {
    W: PAPER,
    U: PAPER,
    B: PAPER,
    R: PAPER,
    G: PAPER,
    C: PAPER,
  },
};

const shared = {
  manaSymbols,
  tintedImages: mastheads,
  // A two-color land is halved between its colors, as print halves its cards.
  sectionColors: [
    {
      sections: ["base"],
      color: { from: "pinlines" },
      when: { frameColor: "l", pinlines: { 1: ["w", "u", "b", "r", "g"] } },
    },
  ],
} as const satisfies Partial<LayoutConfig>;

/**
 * The newspaper frame of Breaking News, the bonus sheet of Outlaws of Thunder Junction: the
 * Prosperity Post, its name beside the mana cost. A legendary card has a colored banner over it.
 *
 * The dark gray at the foot is print's own. Print made one planeswalker (Oko, OTP 50); its
 * badges are redrawn from it, and a zero's, which it has not, is made to match. It also made one
 * split card (Crime // Punishment, OTP 39).
 */
export const breakingNewsFrame = {
  name: "Breaking News",
  description:
    "The newspaper showcase frame from Outlaws of Thunder Junction's Breaking News.",
  previewImage: preview,
  tags: ["Showcase", "Outlaws of Thunder Junction"],
  templateSettings: {
    masthead: {
      type: "select",
      label: "Masthead",
      helperText:
        "Long Mana Cost moves the newspaper's name left, to leave room for a cost of six symbols or more.",
      defaultValue: MASTHEAD.usual,
      options: Object.values(MASTHEAD),
    },
  },
  config: {
    layouts: {
      normal: {
        ...shared,
        boxes,
        frameAssets: {
          base,
          land: base,
          crown: { base: crown },
          pt: Object.fromEntries(FRAME_COLORS.map((color) => [color, pt])),
        },
        // The banner is cut to its visible part, which starts here.
        crownConfig: { x: 0, y: 118 },
      },
      normal_planeswalker: {
        ...shared,
        // The app draws the number alone, so its badge is laid on here.
        tintedImages: [
          ...mastheads,
          {
            src: badges.startingLoyalty,
            x: 2547,
            y: 3815,
            color: "#ffffff",
            keepColors: true,
          },
        ],
        boxes: threeAbilityBoxes,
        tallBoxes: fourAbilityBoxes,
        twoAbilityBoxes,
        frameAssets: {
          base: walker,
          land: walker,
          planeswalker: badges,
        },
        planeswalkerConfig: {
          abilitySpacing: 0.005,
          separatorHeight: 0,
          textPaddingX: 234,
          staticTextPaddingX: 150,
          textPaddingRight: 20,
          bandFade: 24,
          plusBadgeOffsetY: 0,
          minusBadgeOffsetY: 0,
          zeroBadgeOffsetY: 0,
          costFontSize: 104,
          badgeColor: "#322e2f",
        },
      },
      split: { ...splitLayoutConfig, manaSymbols },
    },
  },
} as const satisfies Frame;
