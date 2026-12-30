import { CardBoxes, LayoutConfig } from "@cardanvil/frame-kit";

import * as base from "./base";
import * as basicMark from "./basicMark";
import * as crowns from "./crowns";
import * as crownCompanionInsert from "./crowns/companionInsert";
import * as crownNickname from "./crowns/nickname";
import * as crownNyxInsert from "./crowns/nyxInsert";
import * as devoid from "./devoid";
import * as land from "./land";
import * as masks from "./masks";
import * as miracle from "./miracle";
import black from "./misc/black.webp";
import titleNyx from "./misc/nyxTitle.webp";
import * as nickname from "./nickname";
import * as nyx from "./nyx";
import * as pt from "./pt";

// Text box boundaries for the normal frame (3264x4440 canvas)
const boxes: CardBoxes = {
  art: {
    x: 376,
    y: 610,
    width: 2512,
    height: 1839,
  },
  mana: {
    x: 370,
    y: 373,
    width: 2536,
    height: 177,
    fontSize: 55,
  },
  title: {
    x: 390,
    y: 385,
    width: 2540,
    height: 172,
    fontSize: 120,
  },
  type: {
    x: 390,
    y: 2532,
    width: 2500,
    height: 144,
    fontSize: 106,
  },
  setSymbol: {
    x: 2590,
    y: 2505,
    width: 300,
    height: 175,
  },
  rules: {
    x: 390,
    y: 2766,
    width: 2471,
    height: 1180,
    fontSize: 116,
  },
  pt: {
    x: 2446,
    y: 3826,
    width: 530,
    height: 260,
    fontSize: 116,
    // The vehicle plate is dark, so a vehicle's P/T is white.
    overrides: [{ when: { frameColor: "v" }, style: { color: "white" } }],
  },
  ptImage: {
    x: 2429,
    y: 3826,
  },
  nicknameTitle: {
    x: 580,
    y: 606,
    width: 2106,
    height: 140,
    fontSize: 70,
    color: "white",
  },
};

/** Everything inside the border, for a frame the art shows through. */
export const seeThroughArt = { x: 238, y: 240, width: 2784, height: 3800 };

export const regularLayoutConfig: LayoutConfig = {
  boxes,
  frameAssets: {
    base,
    land,
    nyx,
    pt,
    crown: {
      base: crowns,
      // The crown of a card with a nickname: the banner's outline is the
      // crown's own color, in one piece with the bar under the name. It is
      // the crown above with the `nickname` banner under it, so it only
      // fits a layout that puts both where this one does. The
      // `useNicknameCrown` setting turns it off.
      nickname: crownNickname,
      nyxInsert: crownNyxInsert,
      companionInsert: crownCompanionInsert,
    },
    nickname,
    black,
    titleNyx,
  },
  masks,
  colorArtOverrides: { c: seeThroughArt },
  crownConfig: {
    x: 217,
    y: 221,
  },
  nicknameConfig: {
    x: 377,
    y: 575,
  },
};

/**
 * The `normal` layout. Its devoid frames, its miracle art and its basic lands'
 * mana symbols are kept out of `regularLayoutConfig`, which frames of
 * other shapes are built from.
 */
export const normalLayoutConfig: LayoutConfig = {
  ...regularLayoutConfig,
  frameAssets: {
    ...regularLayoutConfig.frameAssets,
    devoid,
    miracle,
    basicLandMark: basicMark,
  },
  devoidArt: seeThroughArt,
};
