import {
  type Frame,
  type LayoutConfig,
  type RenderCondition,
} from "@cardanvil/frame-kit";

import * as base from "./base";
import { BRACKET, boxes, INK, PLAQUE } from "./boxes";
import bracket from "./bracket.webp";
import preview from "./preview.png";
import pt from "./pt.webp";

/** Print cuts its symbols into the stone: a ring with the glyph inside, all in one dark brown. */
const allInk = { W: INK, U: INK, B: INK, R: INK, G: INK, C: INK } as const;
const manaSymbols: LayoutConfig["manaSymbols"] = {
  style: "hollow",
  colors: allInk,
  glyphColors: allInk,
};

/** A card's two colors side by side, or the gold print gives them all. */
const TWO_COLORS = { both: "Both Colors", gold: "Gold (As Printed)" } as const;
const twoColor = {
  pinlines: { 1: ["w", "u", "b", "r", "g"] },
} as const satisfies RenderCondition;

/**
 * The temple front of the Amonkhet Invocations, from the art of the Card Conjurer pack. The
 * name and the mana cost are each in a cartouche, and the line between them moves with the cost.
 *
 * Print fills the rest of a name or type line with hieroglyphs. The font has them on the digits
 * 1 to 6, and the bar beside a name on `|`, so typing them round a name does the same.
 */
export const amonkhetInvocationsFrame = {
  name: "Amonkhet Invocations",
  description:
    "The temple frame of the Amonkhet Invocations, its name, type and symbols cut into the stone.",
  previewImage: preview,
  tags: ["Showcase", "Amonkhet"],
  templateSettings: {
    twoColors: {
      type: "select",
      label: "Two-Color Cards",
      helperText: "Both Colors paints the pillars in one color each.",
      defaultValue: TWO_COLORS.both,
      options: Object.values(TWO_COLORS),
    },
  },
  config: {
    layouts: {
      normal: {
        boxes,
        manaSymbols,
        frameAssets: {
          base,
          land: base,
        },
        tintedImages: [
          {
            src: bracket,
            ...BRACKET,
            color: "#ffffff",
            keepColors: true,
            manaSlot: true,
          },
          {
            src: pt,
            ...PLAQUE,
            color: "#ffffff",
            keepColors: true,
            showWith: "powerToughness",
          },
        ],
        sectionColors: [
          {
            sections: ["base"],
            color: "m",
            when: { ...twoColor, settings: { twoColors: TWO_COLORS.gold } },
          },
          // A two-color land is halved between its colors, as a spell is.
          {
            sections: ["base"],
            color: { from: "pinlines" },
            when: { ...twoColor, frameColor: "l" },
          },
        ],
      },
    },
  },
} as const satisfies Frame;
