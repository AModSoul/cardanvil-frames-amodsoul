import { type Frame } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import * as crown from "./crown";
import preview from "./preview.png";
import * as pt from "./pt";

/**
 * The paranormal showcase of Duskmourn: House of Horror (DSK 302-327): a picture on an old television,
 * wired to the glimmer. A legendary card has more wiring along its top. Print's one land is gold.
 */
export const paranormalFrame = {
  name: "Paranormal",
  description:
    "The haunted television showcase frame from Duskmourn: House of Horror.",
  previewImage: preview,
  tags: ["Showcase", "Duskmourn: House of Horror"],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: base, crown: { base: crown }, pt },
        crownConfig: { x: 0, y: 186 },
        // A card of two colors has each on its own side.
        sectionColors: [
          {
            sections: ["base", "crown", "pt"],
            color: { from: "pinlines" },
            when: { pinlines: { 1: ["w", "u", "b", "r", "g"] } },
          },
        ],
      },
    },
  },
} as const satisfies Frame;
