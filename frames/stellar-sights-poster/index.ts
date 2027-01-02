import { type Frame } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import preview from "./preview.png";
import * as pt from "./pt";

/**
 * The poster frame of Edge of Eternities' Stellar Sights lands: full art under a see-through
 * panel that holds the name, the type and the rules, over a black foot.
 *
 * Print made only lands in it, so the plate for power and toughness is not a printed one: it is
 * the panel's own rim and glass, made small.
 */
export const stellarSightsPosterFrame = {
  name: "Stellar Sights Poster",
  description:
    "The poster frame of the Stellar Sights lands from Edge of Eternities.",
  previewImage: preview,
  tags: ["Showcase", "Full art", "Edge of Eternities"],
  config: {
    layouts: {
      normal: {
        boxes,
        // Lands take the same art: a land with colors is drawn from `land`.
        frameAssets: { base, land: base, pt },
        // A two-color land is halved between its colors, as print's are.
        sectionColors: [
          {
            sections: ["base"],
            color: { from: "pinlines" },
            when: {
              frameColor: "l",
              pinlines: { 1: ["w", "u", "b", "r", "g"] },
            },
          },
        ],
      },
    },
  },
} as const satisfies Frame;
