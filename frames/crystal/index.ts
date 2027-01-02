import { type Frame, FRAME_COLORS } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import * as crown from "./crown";
import preview from "./preview.png";
import * as pt from "./pt";
import silver from "./silver.webp";

const COLORS = ["w", "u", "b", "r", "g"] as const;

/** The P/T plates are pictures laid on the card, not the layout's `pt`, which hides what is laid with it. */
const plate = {
  x: 2412,
  y: 3770,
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
  { ...plate, src: silver, when: { hybrid: true, pinlines: { 1: COLORS } } },
];

/**
 * Ikoria's crystals round full art, as its ten companions have them in Multiverse Legends (MUL 42, 44, 47,
 * 48, 51, 52, 54, 62, 64 and 65). A legend's name bar has crystals along its top too.
 *
 * Print has only hybrid cards, each half in its own color with a silver plate. The artifact's crystals are
 * white's in cool grey.
 */
export const crystalFrame = {
  name: "Ikoria Crystal",
  description: "The crystal showcase frame of Ikoria from Multiverse Legends.",
  previewImage: preview,
  tags: ["Showcase", "Multiverse Legends"],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: base, crown: { base: crown } },
        crownConfig: { x: 0, y: 193 },
        // A card of two colors has each on its own side.
        sectionColors: [
          {
            sections: ["base", "crown"],
            color: { from: "pinlines" },
            when: { pinlines: { 1: COLORS } },
          },
        ],
        tintedImages: plates,
      },
    },
  },
} as const satisfies Frame;
