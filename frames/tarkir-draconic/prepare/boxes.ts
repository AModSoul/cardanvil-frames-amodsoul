import { type CardBoxes } from "@cardanvil/frame-kit";

import { boxes as normalBoxes } from "../boxes";

/**
 * The Omen's two pages the other way round, as a Prepare card is printed: the card's own rules on
 * the left, and its spell on the right. The spell's text stops above the power and toughness.
 */
export const boxes: CardBoxes = {
  ...normalBoxes,

  rules: { x: 403, y: 2771, width: 1205, height: 1160, fontSize: 110.5 },

  // The box's height sets the size of its symbols.
  insetMana: { x: 1692, y: 2762, width: 1184, height: 156, fontSize: 55 },
  insetTitle: { x: 1692, y: 2788, width: 1180, height: 140, fontSize: 91.5 },
  insetType: { x: 1692, y: 2988, width: 1180, height: 140, fontSize: 91.8 },
  insetRules: { x: 1692, y: 3180, width: 1170, height: 620, fontSize: 112.5 },
};
