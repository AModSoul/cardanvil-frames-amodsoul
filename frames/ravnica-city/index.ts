import { type Frame, FRAME_COLORS } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import * as gemsLeft from "./gemsLeft";
import * as gemsRight from "./gemsRight";
import * as masks from "./masks";
import preview from "./preview.png";
import * as pt from "./pt";

const COLORS = ["w", "u", "b", "r", "g"] as const;

/** The P/T plates are pictures laid on the card, not the layout's `pt`, which hides what is laid with it. */
const plate = {
  x: 2432,
  y: 3802,
  color: "#ffffff",
  keepColors: true,
  showWith: "powerToughness",
} as const;
const plates = [
  ...FRAME_COLORS.map((color) => ({
    ...plate,
    src: pt[color],
    when: { frameColor: color },
  })),
  // Two colors: gold's plate, with each color's gems on its own side.
  { ...plate, src: pt.m, when: { pinlines: { 1: COLORS } } },
  ...COLORS.flatMap((color) => [
    {
      ...plate,
      src: gemsLeft[color],
      when: { pinlines: { 0: color, 1: COLORS } },
    },
    {
      ...plate,
      src: gemsRight[color],
      x: 2712,
      when: { pinlines: { 0: COLORS, 1: color } },
    },
  ]),
];

/**
 * Ravnica's skyline round the picture, as the plane's legends have it in Multiverse Legends (MUL 35, 45,
 * 46, 53 and 61) and Murders at Karlov Manor (MKM 317-321).
 *
 * A card of two colors has a roof of each, and gold paper in its bars and on its plate.
 */
export const ravnicaCityFrame = {
  name: "Ravnica City",
  description:
    "The architecture showcase frame of Ravnica from Multiverse Legends and Murders at Karlov Manor.",
  previewImage: preview,
  tags: ["Showcase", "Multiverse Legends", "Murders at Karlov Manor"],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: base },
        masks,
        // Two colors: each has its half of the city, with gold's paper.
        sectionColors: [
          {
            sections: ["base"],
            color: { from: "pinlines" },
            when: { pinlines: { 1: COLORS } },
          },
          {
            sections: ["titleAndType"],
            color: "m",
            when: { pinlines: { 1: COLORS } },
          },
        ],
        tintedImages: plates,
      },
    },
  },
} as const satisfies Frame;
