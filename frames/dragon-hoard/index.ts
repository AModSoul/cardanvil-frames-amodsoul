import {
  type Frame,
  type LayoutConfig,
  type SectionColors,
  type TemplateSettingsConfig,
} from "@cardanvil/frame-kit";

import * as adventureBase from "./adventure/base";
import { boxes as adventureBoxes } from "./adventure/boxes";
import * as adventureMasks from "./adventure/masks";
import * as base from "./base";
import { boxes } from "./boxes";
import rightHalf from "./masks/rightHalf.webp";
import titleAndType from "./masks/titleAndType.webp";
import * as prepareBase from "./prepare/base";
import { boxes as prepareBoxes } from "./prepare/boxes";
import * as prepareMasks from "./prepare/masks";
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

/** The spell on the text box's left page, the card's own rules on its right. */
const spellOnLeft: LayoutConfig = {
  boxes: adventureBoxes,
  frameAssets: { base: adventureBase, land: adventureBase, pt },
  masks: adventureMasks,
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
 * The Hobbit's Dragon Hoard showcase frame: a dragon's tail as the name banner, its scales down
 * both sides, and a text box of treasure.
 *
 * Print has no Prepare cards in it: theirs is the Adventure's plate turned over onto the normal
 * frame.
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
      adventure: { ...spellOnLeft, templateSettings: spellPage("left") },
      omen: { ...spellOnLeft, templateSettings: spellPage("left") },
      prepare: { ...spellOnRight, templateSettings: spellPage("right") },
    },
    alternateLayouts: {
      left: { prepare: spellOnLeft },
      right: { adventure: spellOnRight, omen: spellOnRight },
    },
  },
} as const satisfies Frame;
