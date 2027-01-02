import { type Frame } from "@cardanvil/frame-kit";

import * as base from "./base";
import black from "./black.webp";
import { boxes, sunBoxes, moonBoxes } from "./boxes";
import * as crown from "./crown";
import * as crownCircle from "./crownCircle";
import * as iconMoon from "./iconMoon";
import * as iconSun from "./iconSun";
import * as masks from "./masks";
import * as moon from "./moon";
import * as moonMasks from "./moonMasks";
import preview from "./preview.png";
import * as pt from "./pt";
import * as sun from "./sun";
import * as sunMasks from "./sunMasks";

const colorIndicator = { size: 108 } as const;

/**
 * The eternal night frame of Innistrad's legendary creatures (MID 312-325, VOW 317-328), which print has over
 * drawings in black ink.
 *
 * Each color's stone is gray, and only its lines and its crown are colored. The bars and the text box let the
 * picture through, so the art runs the height of the card. A transforming card has the sun on its front and the
 * moon on its back, both at the left. Print has none for artifacts and lands. The lines and crowns are the M15 frame's.
 */
export const eternalNightFrame = {
  name: "Eternal Night",
  description:
    "The black-and-white showcase frame of Innistrad's legends, from Midnight Hunt and Crimson Vow.",
  previewImage: preview,
  tags: ["Showcase", "Innistrad: Midnight Hunt", "Innistrad: Crimson Vow"],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: base, crown: { base: crown }, pt, black },
        masks,
        crownConfig: { x: 217, y: 223 },
        colorIndicator,
      },
      transform: {
        boxes: sunBoxes,
        frameAssets: {
          base: sun,
          land: sun,
          crown: { base: crownCircle },
          black,
          pt,
          dfcIconColorSet: iconSun,
        },
        masks: sunMasks,
        backBoxes: moonBoxes,
        backFrameAssets: {
          base: moon,
          land: moon,
          crown: { base: crownCircle },
          black,
          pt,
          dfcIconColorSet: iconMoon,
        },
        backMasks: moonMasks,
        crownConfig: { x: 217, y: 223 },
        colorIndicator,
      },
    },
  },
} as const satisfies Frame;
