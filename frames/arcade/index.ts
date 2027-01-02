import { FRAME_COLORS, type Frame } from "@cardanvil/frame-kit";

import { characters, frame } from "./art";
import { boxes } from "./boxes";
import arcadeManaFont from "./fonts/ArcadeMana.ttf";
import arcadeTextFont from "./fonts/ArcadeText.ttf";
import { arcadeMana } from "./mana";
import { NO_CHARACTER, TWO_COLORS, WHITE, tintedImages } from "./paint";
import preview from "./preview.png";

/**
 * The arcade frame of Teenage Mutant Ninja Turtles (TMC 83-97): pixel boxes over full art, pixel
 * text and mana, and a little character leaning on the type line.
 *
 * Drawn a cell at a time on print's own grid, 22.265 px to a cell, so nothing here is enlarged.
 * The redraw began as Card Conjurer's "Pixel (TMT)" frame.
 */
export const arcadeFrame = {
  name: "Arcade",
  description:
    "The pixel art showcase frame from Magic: The Gathering | Teenage Mutant Ninja Turtles.",
  previewImage: preview,
  tags: ["Showcase", "Full Art", "Teenage Mutant Ninja Turtles"],
  templateSettings: {
    character: {
      type: "select",
      label: "Character",
      helperText: "The little character leaning on the type line.",
      defaultValue: NO_CHARACTER,
      options: [NO_CHARACTER, ...Object.keys(characters)],
    },
    twoColors: {
      type: "select",
      label: "Two-Color Cards",
      helperText:
        "Both Colors draws the frame in the card's first color with accents in its second. Gold draws it as a card of three or more colors.",
      defaultValue: TWO_COLORS.both,
      options: Object.values(TWO_COLORS),
    },
    white: {
      type: "select",
      label: "White",
      helperText: "The color of a white card's frame. Print uses a blue-gray.",
      defaultValue: WHITE.print,
      options: Object.values(WHITE),
    },
  },
  fonts: [
    {
      family: "Arcade Text",
      src: arcadeTextFont,
      postScriptName: "ArcadeText-Regular",
    },
    { family: "Arcade Mana", src: arcadeManaFont },
  ],
  config: {
    layouts: {
      normal: {
        boxes,
        // One picture for every color: the colors are in `tintedImages`.
        frameAssets: {
          base: Object.fromEntries(FRAME_COLORS.map((color) => [color, frame])),
        },
        tintedImages,
        manaSymbols: { font: arcadeMana },
      },
    },
  },
} as const satisfies Frame;
