import { type Frame } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import preview from "./preview.png";
import * as pt from "./pt";

/**
 * The frame of Edge of Eternities' Stellar Sights lands: a name bar and a text box the art shows
 * through, between two starry wings, over a black foot.
 *
 * Print made only lands in it, so the plate for power and toughness is not a printed one: it is
 * the name bar's two ends, joined. Print sets the name in a typeface of its own, Magic Fomalhaut,
 * which the app ships: the title box names it.
 */
export const stellarSightsFrame = {
  name: "Stellar Sights",
  description: "The frame of the Stellar Sights lands from Edge of Eternities.",
  previewImage: preview,
  tags: ["Showcase", "Edge of Eternities"],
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
