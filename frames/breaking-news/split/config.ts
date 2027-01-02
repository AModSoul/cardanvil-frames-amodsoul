import {
  type CardBoxes,
  type LayoutConfig,
  type SecondFaceBoxes,
} from "@cardanvil/frame-kit";

import { boxes as page } from "../boxes";
import * as base from "./index";
import * as masks from "./masks";

/**
 * Print's one split card, Crime // Punishment (OTP 39): two of the paper's pages side by side, the
 * left one lying over the right. Both are read with the card turned a quarter turn clockwise, so
 * these are measured on the sheet lying on its side, 4440 wide and 3264 tall. The second page is
 * the first moved 1876px right.
 */
const HALF = 1876;

const artWindow = { x: 554, y: 702, width: 1654, height: 1044 };

const boxes = {
  rotation: 90,
  // Across both windows, for a card with one art. An import gives each half its own.
  art: { ...artWindow, width: HALF + artWindow.width },
  firstArt: artWindow,
  mana: { ...page.mana, x: 1307, y: 331, width: 946, height: 148 },
  title: { ...page.title, x: 690, y: 505, width: 1384, fontSize: 150 },
  type: { ...page.type, x: 604, y: 1803, width: 1400, fontSize: 117 },
  setSymbol: { x: 1856, y: 1802, width: 300, height: 102, align: "right" },
  rules: { x: 606, y: 1978, width: 1500, height: 970, fontSize: 112.5 },
  collectorInfo: page.collectorInfo,
} as const satisfies CardBoxes;

const secondFaceBoxes: SecondFaceBoxes = {
  rotation: 90,
  art: { ...artWindow, x: artWindow.x + HALF },
  mana: { ...boxes.mana, x: boxes.mana.x + HALF },
  title: { ...boxes.title, x: boxes.title.x + HALF },
  type: { ...boxes.type, x: boxes.type.x + HALF },
  setSymbol: { ...boxes.setSymbol, x: boxes.setSymbol.x + HALF },
  rules: { ...boxes.rules, x: boxes.rules.x + HALF },
};

/** A split card, each page in its own half's colors. */
export const splitLayoutConfig = {
  boxes,
  secondFaceBoxes,
  frameAssets: { base, land: base },
  masks,
} as const satisfies LayoutConfig;
