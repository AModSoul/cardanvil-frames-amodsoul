import { type Frame } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import preview from "./preview.png";
import * as pt from "./pt";

/**
 * The storybook frame of Lorwyn Eclipsed: a bark name bar over the art, and a page of pale paper
 * held between two carved trunks.
 *
 * Print made no land in it, so the land frame is the red one with its brightness mapped onto
 * land tones. Two-color cards are halved between their colors, as print's are.
 */
export const lorwynFableFrame = {
  name: "Lorwyn Fable",
  description: "The storybook showcase frame from Lorwyn Eclipsed.",
  previewImage: preview,
  tags: ["Showcase", "Lorwyn Eclipsed"],
  config: {
    layouts: {
      normal: {
        boxes,
        // Lands take the same art: a land with colors is drawn from `land`.
        frameAssets: { base, land: base, pt },
        // A two-color land is halved between its colors.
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
