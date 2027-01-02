import { type Frame } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import * as crown from "./crown";
import preview from "./preview.png";
import * as pt from "./pt";

/**
 * The vault frame of The Big Score (BIG 31 to 60): brass machinery round a
 * pale text box, lit in the card's color.
 *
 * The art is Arena's own, enlarged and set on the sheet where printed cards
 * have it. A legendary card's arch over the name bar is its crown.
 */
export const vaultFrame = {
  name: "Vault",
  description: "The vault showcase frame from The Big Score.",
  previewImage: preview,
  tags: ["Showcase", "The Big Score"],
  config: {
    layouts: {
      normal: {
        boxes,
        // Lands take the same art: a land with colors is drawn from `land`.
        frameAssets: { base, land: base, pt, crown: { base: crown } },
        // The crowns are cut to their visible part, which starts here.
        crownConfig: { x: 333, y: 0 },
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
