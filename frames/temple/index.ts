import { type Frame } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import preview from "./preview.png";
import * as pt from "./pt";

const COLORS = ["w", "u", "b", "r", "g"] as const;

/**
 * Tarkir's temple round the picture, as its legends have it in Multiverse Legends (MUL 1, 27 and 60).
 *
 * A card of two colors has a wing of each, and gold's plate.
 */
export const templeFrame = {
  name: "Tarkir Temple",
  description: "The temple showcase frame of Tarkir from Multiverse Legends.",
  previewImage: preview,
  tags: ["Showcase", "Multiverse Legends"],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: base, pt },
        // Two colors: each has its own side, with gold's plate.
        sectionColors: [
          {
            sections: ["base"],
            color: { from: "pinlines" },
            when: { pinlines: { 1: COLORS } },
          },
          { sections: ["pt"], color: "m", when: { pinlines: { 1: COLORS } } },
        ],
      },
    },
  },
} as const satisfies Frame;
