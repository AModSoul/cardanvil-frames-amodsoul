import { CardBoxes, LayoutConfig, omit } from "@cardanvil/frame-kit";

import { adventureLayoutConfig } from "../adventure/config";
import { levelerLayoutConfig } from "../leveler/config";
import { mdfcLayoutConfig } from "../mdfc/config";
import { mutateLayoutConfig } from "../mutate/config";
import { omenLayoutConfig } from "../omen/config";
import { prepareLayoutConfig } from "../prepare/config";
import { prototypeLayoutConfig } from "../prototype/config";
import { normalLayoutConfig } from "../regular/config";
import { stationLayoutConfig } from "../station/config";
import { transformLayoutConfig } from "../transform/config";
import * as crownCompanionInsert from "./crowns/companionInsert";
import * as crownNyxInsert from "./crowns/nyxInsert";
import * as crowns from "./crowns/regular";
import * as crownsNickname from "./crowns/regular/nickname";
import * as backCrowns from "./crowns/transformBack";
import * as backCrownsNickname from "./crowns/transformBack/nickname";
import * as frontCrowns from "./crowns/transformFront";
import * as frontCrownsNickname from "./crowns/transformFront/nickname";
import legendaryMask from "./masks/legendary.webp";
import modalMask from "./masks/modal.webp";
import regularMask from "./masks/regular.webp";
import transformBackMask from "./masks/transformBack.webp";
import transformFrontMask from "./masks/transformFront.webp";
import modalOverlay from "./overlays/modal.webp";
import regularOverlay from "./overlays/regular.webp";
import transformBackOverlay from "./overlays/transformBack.webp";
import transformFrontOverlay from "./overlays/transformFront.webp";

// Universes Beyond with extended art, made as the built-in Extended Art frame
// makes it of M15: its masks and its overlays, and Borderless's Universes Beyond
// crowns.

type FrameAssets = LayoutConfig["frameAssets"];
type Crown = FrameAssets["crown"];

/** The frame's boxes, with the art out to the sides and the type on a dark bar. */
const extendedBoxes = (boxes: CardBoxes): CardBoxes => ({
  ...boxes,
  art: { x: 0, y: 412, width: 3264, height: 2344 },
  // On every card, so nothing the frame changes the color of its type for
  // applies.
  type: { ...omit(boxes.type, ["overrides"]), color: "white" },
});

/**
 * The frame's art under `overlay`: the see-through type bar, and the shadow the
 * name bar casts on the art, which follows the bar's own outline.
 */
const extendedAssets = (
  frameAssets: FrameAssets,
  crown: Crown,
  overlay: string,
): FrameAssets => ({ ...frameAssets, crown, extendedOverlay: overlay });

/**
 * The cuts of a layout's frame: beside the art as `extended` has it, and, under a
 * crown's ends, what is left there of the frame's sides. Print shows the art there
 * on a legendary card, and the sides on any other.
 */
const extendedMasks = (
  masks: LayoutConfig["masks"],
  extended: string,
): LayoutConfig["masks"] => ({ ...masks, extended, legendary: legendaryMask });

// The colorless and devoid frames are see-through, and the art runs behind all
// of them.
const seeThroughArt = { x: 0, y: 240, width: 3264, height: 3800 };

// The frame is cut away beside the art, down to its name bar. Borderless's crown
// has no side pieces to hang over the cut.
const shared = {
  colorArtOverrides: { c: seeThroughArt },
  crownConfig: { x: 224, y: 215, nyxInsertY: 216 },
} satisfies Partial<LayoutConfig>;

const regularCrown: Crown = {
  base: crowns,
  nickname: crownsNickname,
  nyxInsert: crownNyxInsert,
  companionInsert: crownCompanionInsert,
};
const frontCrown: Crown = {
  base: frontCrowns,
  nickname: frontCrownsNickname,
  nyxInsert: crownNyxInsert,
};
const backCrown: Crown = {
  base: backCrowns,
  nickname: backCrownsNickname,
  nyxInsert: crownNyxInsert,
};

/** A layout with the regular name and type bars, cut as print cuts it. */
const extendedLayout = (layout: LayoutConfig): LayoutConfig => ({
  ...layout,
  ...shared,
  devoidArt: seeThroughArt,
  boxes: extendedBoxes(layout.boxes),
  frameAssets: extendedAssets(layout.frameAssets, regularCrown, regularOverlay),
  masks: extendedMasks(layout.masks, regularMask),
});

export const extendedNormalLayoutConfig = extendedLayout(normalLayoutConfig);

export const extendedAdventureLayoutConfig = extendedLayout(
  adventureLayoutConfig,
);

export const extendedOmenLayoutConfig = extendedLayout(omenLayoutConfig);

export const extendedPrepareLayoutConfig = extendedLayout(prepareLayoutConfig);

export const extendedPrototypeLayoutConfig = extendedLayout(
  prototypeLayoutConfig,
);

export const extendedLevelerLayoutConfig = extendedLayout(levelerLayoutConfig);

// The art shows through the top of its text box as well.
export const extendedMutateLayoutConfig: LayoutConfig = (() => {
  const layout = extendedLayout(mutateLayoutConfig);
  const art = { x: 0, y: 412, width: 3264, height: 2867 };
  return { ...layout, boxes: { ...layout.boxes, art } };
})();

// Its frame is see-through whatever its color, so the art runs behind it all.
export const extendedStationLayoutConfig: LayoutConfig = (() => {
  const layout = extendedLayout(stationLayoutConfig);
  return { ...layout, boxes: { ...layout.boxes, art: seeThroughArt } };
})();

const transform = transformLayoutConfig;

export const extendedTransformLayoutConfig: LayoutConfig = {
  ...transform,
  ...shared,
  boxes: extendedBoxes(transform.boxes),
  frameAssets: extendedAssets(
    transform.frameAssets,
    frontCrown,
    transformFrontOverlay,
  ),
  // Cut round the circle at the left end of the name bar, and on the back at
  // the right.
  masks: extendedMasks(transform.masks, transformFrontMask),
  ...(transform.backBoxes && { backBoxes: extendedBoxes(transform.backBoxes) }),
  ...(transform.backFrameAssets && {
    backFrameAssets: extendedAssets(
      transform.backFrameAssets,
      backCrown,
      transformBackOverlay,
    ),
  }),
  backMasks: extendedMasks(transform.backMasks, transformBackMask),
  compositeMasks: { ...transform.compositeMasks, extended: regularMask },
};

const modal = mdfcLayoutConfig;

export const extendedMdfcLayoutConfig: LayoutConfig = {
  ...modal,
  ...shared,
  devoidArt: seeThroughArt,
  boxes: extendedBoxes(modal.boxes),
  frameAssets: extendedAssets(modal.frameAssets, frontCrown, modalOverlay),
  // Cut round the pointed circle, which both faces have at the left.
  masks: extendedMasks(modal.masks, modalMask),
  ...(modal.backBoxes && { backBoxes: extendedBoxes(modal.backBoxes) }),
  ...(modal.backFrameAssets && {
    backFrameAssets: extendedAssets(
      modal.backFrameAssets,
      frontCrown,
      modalOverlay,
    ),
  }),
  backMasks: extendedMasks(modal.backMasks, modalMask),
  compositeMasks: { ...modal.compositeMasks, extended: regularMask },
};
