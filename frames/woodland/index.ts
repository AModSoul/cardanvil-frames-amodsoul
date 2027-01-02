import { type Frame } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import * as crown from "./crown";
import pinlines from "./masks/pinlines.webp";
import preview from "./preview.png";
import * as pt from "./pt";

/**
 * The woodland frame of Bloomburrow: carved wood bars, a leaf under the rules, and the plants of
 * each color down the sides. Legendary cards have more of them growing over the name.
 *
 * Arena draws no black legendary card, so its bare branches and fan mushrooms are redrawn from
 * print. Print made no land, so the land frame is the green one with its brightness mapped onto
 * land tones.
 */
export const woodlandFrame = {
  name: "Woodland",
  description: "The woodland showcase frame from Bloomburrow.",
  previewImage: preview,
  tags: ["Showcase", "Bloomburrow"],
  config: {
    layouts: {
      normal: {
        boxes,
        // Lands take the same art: a land with colors is drawn from `land`.
        frameAssets: { base, land: base, pt, crown: { base: crown } },
        // The crown covers the whole top of the sheet.
        crownConfig: { x: 0, y: 0 },
        // All of the frame but its colored foot.
        masks: { pinlines },
        // A two-color card is split down to the foot, which stays the gold card's.
        sectionColors: [
          {
            sections: ["base"],
            color: "m",
            when: { pinlines: { 1: ["w", "u", "b", "r", "g"] } },
          },
        ],
      },
    },
  },
} as const satisfies Frame;
