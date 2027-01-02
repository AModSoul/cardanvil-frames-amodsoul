import {
  type Frame,
  type LayoutConfig,
  type RenderCondition,
} from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import * as crown from "./crown";
import * as masks from "./masks";
import preview from "./preview.png";
import * as pt from "./pt";

const twoColor = {
  pinlines: { 1: ["w", "u", "b", "r", "g"] },
} as const satisfies RenderCondition;
const land = { ...twoColor, frameColor: "l" } as const;

/** Print halves the sides, the ring and the crown, and keeps the bars and the text box gold. */
const sectionColors: LayoutConfig["sectionColors"] = [
  { sections: ["base", "crown"], color: { from: "pinlines" }, when: twoColor },
  { sections: ["titleAndType", "rules", "pt"], color: "l", when: land },
  { sections: ["titleAndType", "rules", "pt"], color: "m", when: twoColor },
];

/**
 * The One Ring frame of The Lord of the Rings: Tales of Middle-earth, the art seen through the
 * ring with its inscription round it.
 *
 * Print used it only for legendary creatures. The version without a crown is made from the
 * frame's own type bar, and the land's colors, the plates and the script under the crown are
 * from the Card Conjurer pack.
 */
export const oneRingFrame = {
  name: "The One Ring",
  description:
    "The ring showcase frame from The Lord of the Rings: Tales of Middle-earth.",
  previewImage: preview,
  tags: ["Showcase", "The Lord of the Rings"],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: base, pt, crown: { base: crown } },
        masks,
        // The crown is cut to its own rows, which start here.
        crownConfig: { x: 0, y: 209 },
        sectionColors,
      },
    },
  },
} as const satisfies Frame;
