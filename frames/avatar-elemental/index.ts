import {
  FRAME_COLORS,
  type Frame,
  type LayoutConfig,
} from "@cardanvil/frame-kit";

import * as base from "./base";
import { bendingSettings, medallions } from "./bending";
import { backBoxes, boxes, frontBoxes } from "./boxes";
import back from "./icons/back.webp";
import front from "./icons/front.webp";
import lesson from "./icons/lesson.webp";
import preview from "./preview.png";
import * as pt from "./pt";

/** The silver art for a card of any color. */
const silver = ({ c }: { c: string }) =>
  Object.fromEntries(FRAME_COLORS.map((color) => [color, c]));

const normal: LayoutConfig = {
  boxes,
  // Lands take the same art: a land with colors is drawn from `land`.
  frameAssets: { base, land: base, pt },
  tintedImages: medallions,
  templateSettings: bendingSettings,
  // A two-color land is halved between its colors, as print halves its cards.
  sectionColors: [
    {
      sections: ["base"],
      color: { from: "pinlines" },
      when: { frameColor: "l", pinlines: { 1: ["w", "u", "b", "r", "g"] } },
    },
  ],
};

/**
 * The elemental frame of Magic: The Gathering | Avatar: The Last Airbender: carved bars, a page
 * between two pillars in the style of each color's people, and a medallion with a bending symbol.
 *
 * Every back face print made in it is silver, whatever its colors, and so is a colorless card.
 * Print lets the art show through the silver's sides. Scryfall's art stops above them, so they are
 * solid here, in the tone they average to. Print made no land in it: the land frame is the green
 * one, of carved stone, with its brightness mapped onto land tones.
 */
export const avatarElementalFrame = {
  name: "Avatar Elemental",
  description: "The elemental showcase frame from Avatar: The Last Airbender.",
  previewImage: preview,
  tags: ["Showcase", "Avatar: The Last Airbender"],
  config: {
    layouts: {
      normal,
      // A Lesson is drawn as a front face is, with its own icon by the name.
      transform: {
        ...normal,
        boxes: frontBoxes,
        frameAssets: {
          base,
          land: base,
          pt,
          dfcIcon: front,
          lessonIcon: lesson,
        },
        backBoxes,
        backFrameAssets: { base: silver(base), pt: silver(pt), dfcIcon: back },
      },
    },
  },
} as const satisfies Frame;
