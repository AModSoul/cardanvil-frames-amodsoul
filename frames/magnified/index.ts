import { type Frame } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import * as crown from "./crown";
import preview from "./preview.png";
import * as pt from "./pt";

/**
 * The magnifying glass frame from Murders at Karlov Manor.
 *
 * Print made no creature and no legendary card in it, so the plate for power and toughness and
 * the scrollwork of a legendary card are the ones Arena draws. Nor is there a land: its frame
 * is the gold one with its brightness mapped onto land tones.
 */
export const magnifiedFrame = {
  name: "Magnified",
  description:
    "The magnifying glass showcase frame from Murders at Karlov Manor.",
  previewImage: preview,
  tags: ["Showcase", "Murders at Karlov Manor"],
  config: {
    layouts: {
      normal: {
        boxes,
        // Lands take the same art: a land with colors is drawn from `land`.
        frameAssets: { base, land: base, pt, crown: { base: crown } },
        // The scrollwork is cut to its visible part, which starts here.
        crownConfig: { x: 209, y: 206 },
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
