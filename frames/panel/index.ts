import { type Frame } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes, sagaBoxes } from "./boxes";
import divider from "./divider.webp";
import panelHeading from "./fonts/PanelHeading.ttf";
import panelTextItalic from "./fonts/PanelText-Italic.ttf";
import panelText from "./fonts/PanelText-Regular.ttf";
import preview from "./preview.png";
import * as pt from "./pt";
import * as saga from "./saga";
import tab from "./tab.webp";

const COLORS = ["w", "u", "b", "r", "g"] as const;

/** A card of two colors has each on its own side. */
const sectionColors = [
  {
    sections: ["base"],
    color: { from: "pinlines" },
    when: { pinlines: { 1: COLORS } },
  },
] as const;

/**
 * The panel frame of Magic: The Gathering | Marvel Super Heroes (MSH 297-313): a page of a comic behind
 * two bars and a white box.
 *
 * Its letters are traced from the printed cards. Print lays a Saga's chapters wherever the art leaves
 * room, a note card each; here they share one.
 */
export const panelFrame = {
  name: "Comic Panel",
  description:
    "The comic panel frame from Magic: The Gathering | Marvel Super Heroes.",
  previewImage: preview,
  tags: ["Showcase", "Marvel Super Heroes"],
  fonts: [
    {
      family: "Panel Heading",
      src: panelHeading,
      postScriptName: "PanelHeading-Regular",
    },
    {
      family: "Panel Text",
      src: panelText,
      postScriptName: "PanelText-Regular",
    },
    {
      family: "Panel Text",
      src: panelTextItalic,
      style: "italic",
      postScriptName: "PanelText-Italic",
    },
  ],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: base, pt },
        sectionColors,
      },
      saga: {
        boxes: sagaBoxes,
        frameAssets: { base: saga, land: saga, saga: { badge: tab, divider } },
        sectionColors,
        sagaConfig: {
          skipReminder: true,
          abilitySpacing: 0.01,
          dividerHeight: 0.0023,
          textPaddingX: 150,
          badgeWidth: 196,
          dividerSpan: { x: 1848, width: 1040 },
        },
      },
    },
  },
} as const satisfies Frame;
