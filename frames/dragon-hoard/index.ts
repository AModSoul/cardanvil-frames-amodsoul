import { type Frame, type SectionColors } from "@cardanvil/frame-kit";

import * as adventureBase from "./adventure/base";
import { boxes as adventureBoxes } from "./adventure/boxes";
import * as adventureMasks from "./adventure/masks";
import * as base from "./base";
import { boxes } from "./boxes";
import rightHalf from "./masks/rightHalf.webp";
import titleAndType from "./masks/titleAndType.webp";
import preview from "./preview.png";
import * as pt from "./pt";

/** A two-color land is halved between its colors, as Thranduil's frame is. */
const sectionColors: SectionColors = [
  {
    sections: ["base"],
    color: { from: "pinlines" },
    when: { frameColor: "l", pinlines: { 1: ["w", "u", "b", "r", "g"] } },
  },
];

/**
 * The Hobbit's Dragon Hoard showcase frame: a dragon's tail as the name banner, its scales down
 * both sides, and a text box of treasure.
 *
 * Print has no land frame of its own in the Adventure layout: that one is the green frame's
 * shades in the normal land frame's tones. A two-color card changes color where Thranduil,
 * Sindarin Liege does, print's one: left of the middle in the frame, and across each page of an
 * Adventure on its own. A hybrid's type bar is the colorless frame's inside, as his is.
 */
export const dragonHoardFrame = {
  name: "Dragon Hoard",
  description: "Dragon Hoard Showcase frame from HOB.",
  previewImage: preview,
  tags: ["Showcase"],
  config: {
    layouts: {
      /** Ordinary creatures, spells, artifacts — most cards. */
      normal: {
        boxes,
        // Lands take the same art: a land with colors is drawn from `land`.
        frameAssets: { base, land: base, pt },
        masks: { rightHalf, titleAndType },
        sectionColors,
      },
      /** The adventure on the text box's left page, the card's own rules on its right. */
      adventure: {
        boxes: adventureBoxes,
        frameAssets: { base: adventureBase, land: adventureBase, pt },
        masks: adventureMasks,
        sectionColors,
      },
    },
  },
} as const satisfies Frame;
