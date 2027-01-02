import { type Frame, FRAME_COLORS } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import sewerCaps from "./fonts/SewerCaps.ttf";
import preview from "./preview.png";
import * as pt from "./pt";
import tan from "./tan.webp";

const COLORS = ["w", "u", "b", "r", "g"] as const;

/** The P/T plates are pictures laid on the card, not the layout's `pt`, which hides what is laid with it. */
const plate = {
  x: 2433,
  y: 3818,
  color: "#ffffff",
  keepColors: true,
  showWith: "powerToughness",
} as const;
const plates = [
  ...FRAME_COLORS.map((color) => ({
    ...plate,
    src: pt[color],
    when: { frameColor: color },
  })),
  { ...plate, src: tan, when: { hybrid: true, pinlines: { 1: COLORS } } },
];

/**
 * The sewer frame of Magic: The Gathering | Teenage Mutant Ninja Turtles (TMT 223-252): pipes and
 * stones round the picture, over a manhole cover.
 *
 * A card of two colors has a pipe of each, and a hybrid one a tan plate. Its letters are traced from the
 * printed cards.
 */
export const sewerFrame = {
  name: "Sewer",
  description:
    "The sewer frame from Magic: The Gathering | Teenage Mutant Ninja Turtles.",
  previewImage: preview,
  tags: ["Showcase", "Teenage Mutant Ninja Turtles"],
  fonts: [
    {
      family: "Sewer Caps",
      src: sewerCaps,
      postScriptName: "SewerCaps-Regular",
    },
  ],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: base },
        // A card of two colors has each on its own side, and a hybrid one a tan plate.
        sectionColors: [
          {
            sections: ["base"],
            color: { from: "pinlines" },
            when: { pinlines: { 1: COLORS } },
          },
        ],
        tintedImages: plates,
      },
    },
  },
} as const satisfies Frame;
