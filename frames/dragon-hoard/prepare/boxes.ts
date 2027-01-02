import { type CardBoxes } from "@cardanvil/frame-kit";

import { boxes as normalBoxes } from "../boxes";
import rulesWrap from "./masks/rulesWrap.png";

/**
 * An Adventure's two pages the other way round, as a Prepare card is printed: the card's own rules
 * on the left, and its spell on the right (x 1625-3065). The spell's text stops above the power
 * and toughness plate.
 */
export const boxes: CardBoxes = {
  ...normalBoxes,

  /** The left page keeps the normal box's curved edge, so its text is shaped as the normal box's is. */
  rules: {
    x: 240,
    y: 2735,
    width: 1345,
    height: 1200,
    fontSize: 101,
    mask: rulesWrap,
    textAlign: "left",
  },

  // The box's height sets the size of its symbols.
  insetMana: { x: 1697, y: 2747, width: 1188, height: 144, fontSize: 51 },
  insetTitle: {
    x: 1693,
    y: 2755,
    width: 1200,
    height: 140,
    fontSize: 90,
    color: "white",
  },
  insetType: {
    x: 1693,
    y: 2957,
    width: 1200,
    height: 140,
    fontSize: 90,
    color: "white",
  },
  insetRules: { x: 1693, y: 3172, width: 1200, height: 630, fontSize: 101 },
};
