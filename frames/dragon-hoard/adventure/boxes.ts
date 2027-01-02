import { type CardBoxes } from "@cardanvil/frame-kit";

import { boxes as normalBoxes } from "../boxes";
import rulesWrap from "./masks/rulesWrap.png";

/**
 * An Adventure's text box is two pages. The left is the adventure: a name bar (y 2735–2925), a
 * type bar (2935–3130), then paper down to 3975. The right (x 1636–2960) is paper from 2720 to
 * 3980, and holds the card's own rules. Everything above the pages is the normal layout's.
 *
 * The pages' corners where the holo stamp sits are square: stamps are not drawn.
 */
export const boxes: CardBoxes = {
  ...normalBoxes,

  /** The right page narrows at its top and foot, so its text is shaped too, as the normal box's is. */
  rules: {
    x: 1632,
    y: 2735,
    width: 1380,
    height: 1200,
    fontSize: 101,
    mask: rulesWrap,
    textAlign: "left",
  },

  // The box's height sets the size of its symbols.
  insetMana: { x: 380, y: 2747, width: 1188, height: 144, fontSize: 51 },
  insetTitle: {
    x: 376,
    y: 2755,
    width: 1200,
    height: 140,
    fontSize: 90,
    color: "white",
  },
  insetType: {
    x: 376,
    y: 2957,
    width: 1200,
    height: 140,
    fontSize: 90,
    color: "white",
  },
  insetRules: { x: 390, y: 3172, width: 1200, height: 780, fontSize: 101 },
};
