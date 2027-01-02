import {
  type Frame,
  type LayoutConfig,
  type SectionColors,
  type TemplateSettingsConfig,
} from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import * as omenBase from "./omen/base";
import { boxes as omenBoxes } from "./omen/boxes";
import * as omenMasks from "./omen/masks";
import * as prepareBase from "./prepare/base";
import { boxes as prepareBoxes } from "./prepare/boxes";
import * as prepareMasks from "./prepare/masks";
import preview from "./preview.png";
import * as pt from "./pt";

/**
 * Print's one land, Maelstrom of the Spirit Dragon, has the gold frame, so a land that makes any
 * color does too. One that makes two is halved between them.
 */
const sectionColors: SectionColors = [
  {
    sections: ["base"],
    color: { from: "pinlines" },
    when: {
      frameColor: "l",
      pinlines: { 1: ["w", "u", "b", "r", "g", "m"] },
    },
  },
];

/**
 * Which page a card's second spell is on. Each layout starts as its cards are printed: an Omen's or
 * an Adventure's on the left, a Prepare card's on the right. The renderer looks the other up in
 * `alternateLayouts` by the option's name.
 */
const spellPage = (defaultValue: "left" | "right") =>
  ({
    spellPage: {
      type: "select",
      label: "Spell Page",
      defaultValue,
      options: ["left", "right"],
    },
  }) as const satisfies TemplateSettingsConfig;

/** The spell on the text box's left page, in its own color, and the card's rules on its right. */
const spellOnLeft: LayoutConfig = {
  boxes: omenBoxes,
  frameAssets: { base: omenBase, land: omenBase, pt },
  masks: omenMasks,
  sectionColors,
};

/** The same pages the other way round. */
const spellOnRight: LayoutConfig = {
  boxes: prepareBoxes,
  frameAssets: { base: prepareBase, land: prepareBase, pt },
  masks: prepareMasks,
  sectionColors,
};

/**
 * The draconic frame of Tarkir: Dragonstorm: dragons and their wings round the art, and tails
 * twined into the power and toughness plate.
 *
 * Print has no Prepare cards in it: theirs is the Omen's box turned over.
 *
 * Arena draws no gold or artifact Omen, and nobody has printed one, so those are worked out from
 * the five colors it has. The land frame is the green one with its brightness mapped onto land
 * tones.
 */
export const tarkirDraconicFrame = {
  name: "Tarkir Draconic",
  description: "The draconic showcase frame from Tarkir: Dragonstorm.",
  previewImage: preview,
  tags: ["Showcase", "Tarkir: Dragonstorm"],
  config: {
    layouts: {
      normal: {
        boxes,
        // Lands take the same art: a land with colors is drawn from `land`.
        frameAssets: { base, land: base, pt },
        sectionColors,
      },
      omen: { ...spellOnLeft, templateSettings: spellPage("left") },
      adventure: { ...spellOnLeft, templateSettings: spellPage("left") },
      prepare: { ...spellOnRight, templateSettings: spellPage("right") },
    },
    alternateLayouts: {
      left: { prepare: spellOnLeft },
      right: { omen: spellOnRight, adventure: spellOnRight },
    },
  },
} as const satisfies Frame;
