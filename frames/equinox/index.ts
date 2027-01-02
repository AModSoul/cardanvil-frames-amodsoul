import { type Frame } from "@cardanvil/frame-kit";

import * as badges from "./badges";
import * as base from "./base";
import {
  boxes,
  sunBoxes,
  moonBoxes,
  walkerBoxes,
  walkerTwo,
  walkerFour,
  walkerBackBoxes,
  walkerBackTwo,
  walkerBackFour,
} from "./boxes";
import loyalty from "./loyalty.webp";
import * as masks from "./masks";
import * as moon from "./moon";
import * as moonMasks from "./moonMasks";
import preview from "./preview.png";
import * as pt from "./pt";
import * as ptBack from "./ptBack";
import * as sun from "./sun";
import * as sunMasks from "./sunMasks";
import * as walkerDay from "./walkerDay";
import * as walkerDayMasks from "./walkerDayMasks";
import * as walkerMoon from "./walkerMoon";
import * as walkerMoonMasks from "./walkerMoonMasks";
import * as walkerSun from "./walkerSun";
import * as walkerSunMasks from "./walkerSunMasks";

/** The app draws a planeswalker's loyalty alone, so its badge is laid on here. */
const loyaltyBadge = {
  src: loyalty,
  x: 2536,
  y: 3802,
  color: "#ffffff",
  keepColors: true,
} as const;

/** The dot of a back's color is part of the frame's art, so the app's own is drawn too small to see. */
const colorIndicator = { size: 1, x: 0, gap: 0 } as const;

const planeswalkerConfig = {
  abilitySpacing: 0.005,
  separatorHeight: 0,
  textPaddingX: 188,
  staticTextPaddingX: 40,
  textPaddingRight: 20,
  bandFade: 6,
} as const;

/**
 * The equinox frame of Innistrad: Midnight Hunt (MID 286-311), and of Innistrad's legends in Multiverse Legends
 * (MUL 7 and 41).
 *
 * A transforming card has the sun on its front and the moon on its back, where the leaves have fallen. The bars and
 * the text box let the picture through, so the art runs the height of the card. Print made one planeswalker,
 * Arlinn (MID 307), whose planks are redrawn here for each color; print has none for artifacts and lands.
 */
export const equinoxFrame = {
  name: "Equinox",
  description:
    "The equinox showcase frame of Innistrad: Midnight Hunt, overgrown by day and withered by night.",
  previewImage: preview,
  tags: ["Showcase", "Innistrad: Midnight Hunt", "Multiverse Legends"],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: base, pt },
        masks,
      },
      transform: {
        boxes: sunBoxes,
        frameAssets: { base: sun, land: sun, pt },
        masks: sunMasks,
        backBoxes: moonBoxes,
        backFrameAssets: { base: moon, land: moon, pt: ptBack },
        backMasks: moonMasks,
        colorIndicator,
      },
      normal_planeswalker: {
        boxes: walkerBoxes,
        twoAbilityBoxes: walkerTwo,
        tallBoxes: walkerFour,
        frameAssets: { base: walkerDay, land: walkerDay, planeswalker: badges },
        masks: walkerDayMasks,
        tallMasks: walkerDayMasks,
        tintedImages: [loyaltyBadge],
        planeswalkerConfig,
      },
      transform_planeswalker: {
        boxes: walkerBoxes,
        twoAbilityBoxes: walkerTwo,
        tallBoxes: walkerFour,
        frameAssets: { base: walkerSun, land: walkerSun, planeswalker: badges },
        masks: walkerSunMasks,
        tallMasks: walkerSunMasks,
        backBoxes: walkerBackBoxes,
        backTwoAbilityBoxes: walkerBackTwo,
        backTallBoxes: walkerBackFour,
        backFrameAssets: {
          base: walkerMoon,
          land: walkerMoon,
          planeswalker: badges,
        },
        backMasks: walkerMoonMasks,
        backTallMasks: walkerMoonMasks,
        colorIndicator,
        tintedImages: [loyaltyBadge],
        planeswalkerConfig,
      },
    },
  },
} as const satisfies Frame;
