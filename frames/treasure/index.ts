import { type Frame, type LayoutConfig } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes, openBoxes } from "./boxes";
import * as crown from "./crown";
import preview from "./preview.png";
import * as pt from "./pt";
import rim from "./rim.webp";
import stone from "./stone.webp";

const COLORS = ["w", "u", "b", "r", "g"] as const;
const WINDOW = { coin: "Coin", open: "Open Window" } as const;

const shared = {
  crownConfig: { x: 0, y: 247 },
  // Two colors: each has its own side, with gold's plate.
  sectionColors: [
    {
      sections: ["base", "crown"],
      color: { from: "pinlines" },
      when: { pinlines: { 1: COLORS } },
    },
    { sections: ["pt"], color: "m", when: { pinlines: { 1: COLORS } } },
  ],
} as const;

const openLayout: LayoutConfig = {
  ...shared,
  boxes: openBoxes,
  frameAssets: { base, land: base, crown: { base: crown }, pt },
  tintedImages: [
    { src: rim, x: 950, y: 545, color: "#ffffff", keepColors: true },
  ],
};

/**
 * Ixalan's treasure, as Captain Lannery Storm has it in Multiverse Legends (MUL 20): a coin lying on carved
 * stone, in gold, jade and feathers.
 *
 * The picture is the coin. A setting opens the carved window instead, for any other picture.
 */
export const treasureFrame = {
  name: "Ixalan Treasure",
  description: "The treasure showcase frame of Ixalan from Multiverse Legends.",
  previewImage: preview,
  tags: ["Showcase", "Multiverse Legends"],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: base, crown: { base: crown }, pt },
        ...shared,
        // The frame is cut for both windows, and each layout covers the other's: the stone is every color's.
        tintedImages: [
          { src: stone, x: 642, y: 850, color: "#ffffff", keepColors: true },
        ],
        templateSettings: {
          artWindow: {
            type: "select",
            label: "Picture",
            helperText: "Coin is print's: a round picture lying on the stone.",
            defaultValue: WINDOW.coin,
            options: Object.values(WINDOW),
          },
        },
      },
    },
    alternateLayouts: { [WINDOW.open]: { normal: openLayout } },
  },
} as const satisfies Frame;
