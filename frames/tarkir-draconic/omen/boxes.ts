import { type CardBoxes } from "@cardanvil/frame-kit";

import { boxes as normalBoxes } from "../boxes";

/**
 * An Omen's text box is two pages. The left is the Omen: a name bar (y 2725-2895), a type bar
 * (2945-3095), then paper down to 3960. The right (x 1660-2950) is the card's own rules.
 * Everything above the pages is the normal layout's.
 */
export const boxes: CardBoxes = {
  ...normalBoxes,

  rules: { x: 1686, y: 2771, width: 1205, height: 1160, fontSize: 110.5 },

  // The box's height sets the size of its symbols.
  insetMana: { x: 395, y: 2762, width: 1184, height: 156, fontSize: 55 },
  insetTitle: { x: 395, y: 2788, width: 1180, height: 140, fontSize: 91.5 },
  insetType: { x: 395, y: 2988, width: 1180, height: 140, fontSize: 91.8 },
  insetRules: { x: 395, y: 3180, width: 1170, height: 740, fontSize: 112.5 },
};
