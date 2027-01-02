import { FRAME_COLORS, type Frame } from "@cardanvil/frame-kit";

import base from "./base.webp";
import { boxes } from "./boxes";
import klingonPips from "./fonts/KlingonPips.ttf";
import { klingonMana } from "./mana";
import { tintedImages } from "./paint";
import preview from "./preview.png";

/** One picture for every color: the colors are in `tintedImages`. */
const panel = Object.fromEntries(FRAME_COLORS.map((color) => [color, base]));

/**
 * The Klingon cards of Magic: The Gathering | Star Trek (TRK 426-435): blades of flat metal round a
 * dark red screen with the Empire's emblem.
 *
 * Made from the printed cards alone. The metal is drawn as shapes fitted to print; the screen is the
 * ten cards averaged where their text leaves it bare.
 */
export const klingonFrame = {
  name: "Klingon",
  description:
    "The Klingon Empire frame from Magic: The Gathering | Star Trek.",
  previewImage: preview,
  tags: ["Showcase", "Star Trek"],
  fonts: [
    {
      family: "Klingon Pips",
      src: klingonPips,
      postScriptName: "KlingonPips-Regular",
    },
  ],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base: panel, land: panel },
        manaSymbols: { font: klingonMana },
        tintedImages,
      },
    },
  },
} as const satisfies Frame;
