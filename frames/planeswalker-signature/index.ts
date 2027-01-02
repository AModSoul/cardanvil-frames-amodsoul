import { type Frame, FRAME_COLORS } from "@cardanvil/frame-kit";

import * as badges from "./badges";
import * as base from "./base";
import { boxes, walkerBoxes, twoAbilityBoxes, tallBoxes } from "./boxes";
import * as land from "./land";
import * as loyalty from "./loyalty";
import * as mark from "./mark";
import preview from "./preview.png";
import * as pt from "./pt";
import * as walker from "./walker";
import * as walkerTall from "./walkerTall";

/** A card of two colors is halved between their frames, and one of more is gold. */
const halves = [
  {
    sections: ["base"],
    color: { from: "pinlines" },
    when: { pinlines: { 1: ["w", "u", "b", "r", "g"] } },
  },
] as const;

/**
 * The showcase frame of Core Set 2021, where each color's frame belongs to its planeswalker: Basri, Teferi, Liliana,
 * Chandra and Garruk (M21 286-313).
 *
 * Gold and the artifact's and the land's gray, which print has not, are Basri's frame in other metal. A basic land has
 * its picture in place of the text box. Print's planeswalkers have a badge for each color; the app takes one set for
 * them all, so the badges are Liliana's black, and the starting loyalty has each color's own.
 */
export const planeswalkerSignatureFrame = {
  name: "Planeswalker Signature",
  description:
    "The planeswalkers' signature showcase frame of Core Set 2021, with its planeswalkers and basic lands.",
  previewImage: preview,
  tags: ["Showcase", "Core Set 2021"],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: land, pt, basicLandMark: mark },
        sectionColors: halves,
      },
      normal_planeswalker: {
        boxes: walkerBoxes,
        twoAbilityBoxes,
        tallBoxes,
        frameAssets: {
          base: walker,
          land: walker,
          tall: walkerTall,
          planeswalker: badges,
        },
        sectionColors: halves,
        // The app draws the number alone, so its badge is laid on here.
        tintedImages: FRAME_COLORS.map((color) => ({
          src: loyalty[color],
          x: 2536,
          y: 3792,
          color: "#ffffff",
          keepColors: true,
          when: { frameColor: color },
        })),
        planeswalkerConfig: {
          abilitySpacing: 0.005,
          separatorHeight: 0,
          textPaddingX: 188,
          staticTextPaddingX: 60,
          textPaddingRight: 40,
          bandFade: 6,
        },
      },
    },
  },
} as const satisfies Frame;
