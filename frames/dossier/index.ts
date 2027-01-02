import {
  FRAME_COLORS,
  type Frame,
  type LayoutConfig,
} from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import * as crown from "./crown";
import preview from "./preview.png";
import pt from "./pt.webp";

/** Print's symbols are stamped on the paper: a ring with the glyph inside, each in its color's ink. */
const inks = {
  W: "#a58a5d",
  U: "#1f66b3",
  B: "#2c2040",
  R: "#a8302a",
  G: "#1f6b41",
  C: "#14110f",
} as const;
const manaSymbols: LayoutConfig["manaSymbols"] = {
  style: "hollow",
  colors: inks,
  glyphColors: inks,
};

/**
 * The case file of Murders at Karlov Manor: papers in a clipped folder, with the picture tucked
 * into its corners. A legendary card has a torn strip over its name. Print typed the text.
 */
export const dossierFrame = {
  name: "Dossier",
  description: "The dossier showcase frame from Murders at Karlov Manor.",
  previewImage: preview,
  tags: ["Showcase", "Murders at Karlov Manor"],
  config: {
    layouts: {
      normal: {
        boxes,
        manaSymbols,
        frameAssets: {
          base,
          land: base,
          crown: { base: crown },
          pt: Object.fromEntries(FRAME_COLORS.map((color) => [color, pt])),
        },
        // The strip is cut to its own rows, which start here.
        crownConfig: { x: 0, y: 175 },
        // A two-color card is halved between its inks, a land as well.
        sectionColors: [
          {
            sections: ["base", "crown"],
            color: { from: "pinlines" },
            when: { pinlines: { 1: ["w", "u", "b", "r", "g"] } },
          },
        ],
      },
    },
  },
} as const satisfies Frame;
