import { CardBoxes, LayoutConfig, omit } from "@cardanvil/frame-kit";

import { planeswalkerLayoutConfig } from "../../planewalker/config";
import { mdfcPlaneswalkerLayoutConfig } from "../../planewalker/mdfc/config";
import {
  originTransformPlaneswalkerLayoutConfig,
  transformPlaneswalkerLayoutConfig,
} from "../../planewalker/transform/config";
import * as abilityMasks from "./abilities/masks";
import * as mdfcBackBase from "./mdfc/back/regular";
import * as mdfcBackTall from "./mdfc/back/tall";
import * as mdfcFrontBase from "./mdfc/front/regular";
import * as mdfcMasks from "./mdfc/front/regular/masks";
import * as mdfcFrontTall from "./mdfc/front/tall";
import * as mdfcTallMasks from "./mdfc/front/tall/masks";
import * as nickname from "./nickname";
import * as base from "./regular";
import * as masks from "./regular/masks";
import * as borderlessMasks from "./regular/masks/borderless";
import * as tall from "./tall";
import * as tallMasks from "./tall/masks";
import * as borderlessTallMasks from "./tall/masks/borderless";
import * as backBase from "./transform/back/regular";
import * as backMasks from "./transform/back/regular/masks";
import * as backTall from "./transform/back/tall";
import * as backTallMasks from "./transform/back/tall/masks";
import * as frontBase from "./transform/front/regular";
import * as frontMasks from "./transform/front/regular/masks";
import * as frontTall from "./transform/front/tall";
import * as frontTallMasks from "./transform/front/tall/masks";
import * as originBase from "./transform/originBack/regular";
import * as originMasks from "./transform/originBack/regular/masks";
import * as originTall from "./transform/originBack/tall";
import * as originTallMasks from "./transform/originBack/tall/masks";

// Extended art planeswalkers have none of the textured sides that set Universes
// Beyond apart: a see-through name bar and text box, a dark type bar, pinlines of
// one flat color and a silver loyalty shield. So the art is the built-in Extended
// Art frame's own. No Universes Beyond planeswalker has been printed this way.

type Assets = LayoutConfig["frameAssets"];
type Masks = LayoutConfig["masks"];

/** One face's art: its regular and tall frames, and the masks that cut them. */
interface Face {
  base: Assets["base"];
  tall: Assets["tall"];
  masks: Masks;
  tallMasks: Masks;
}

/**
 * A planeswalker's boxes with the art on the whole of the card's face, and the
 * type on a dark bar. The collector info is left to the frame's defaults.
 */
const extendedBoxes = (boxes: CardBoxes): CardBoxes => ({
  ...omit(boxes, ["collectorInfo"]),
  art: { x: 0, y: 240, width: 3264, height: 3800 },
  type: { ...boxes.type, color: "white" },
});

/** The icons and the badge the frame draws on a face, over its extended art. */
const faceAssets = (from: Assets, face: Face): Assets => ({
  ...from,
  base: face.base,
  tall: face.tall,
  nickname,
  ...(from.planeswalker && {
    planeswalker: {
      ...omit(from.planeswalker, ["colorlessNicknameMasks"]),
      masks: abilityMasks,
    },
  }),
});

/** One of the frame's planeswalkers with extended art, and its back's if any. */
const extendedPlaneswalker = (
  layout: LayoutConfig,
  front: Face,
  back?: Face,
): LayoutConfig => ({
  // The art is behind every color alike, so colorless needs no box of its own.
  ...omit(layout, ["colorArtOverrides"]),
  colorIndicator: { size: 108 },
  boxes: extendedBoxes(layout.boxes),
  ...(layout.twoAbilityBoxes && {
    twoAbilityBoxes: extendedBoxes(layout.twoAbilityBoxes),
  }),
  ...(layout.tallBoxes && { tallBoxes: extendedBoxes(layout.tallBoxes) }),
  frameAssets: faceAssets(layout.frameAssets, front),
  masks: front.masks,
  tallMasks: front.tallMasks,
  // A hybrid's colorless wash covers its type line as well as its name.
  hybridTitleMask: "titleAndType",
  ...(layout.planeswalkerConfig && {
    planeswalkerConfig: {
      ...layout.planeswalkerConfig,
      // The bands fade into each other rather than meeting at a torn edge.
      bandFade: 100,
    },
  }),
  nicknameConfig: { x: 379, y: 524 },
  ...(back && {
    ...(layout.backBoxes && { backBoxes: extendedBoxes(layout.backBoxes) }),
    ...(layout.backTwoAbilityBoxes && {
      backTwoAbilityBoxes: extendedBoxes(layout.backTwoAbilityBoxes),
    }),
    ...(layout.backTallBoxes && {
      backTallBoxes: extendedBoxes(layout.backTallBoxes),
    }),
    ...(layout.backFrameAssets && {
      backFrameAssets: faceAssets(layout.backFrameAssets, back),
    }),
    backMasks: back.masks,
    backTallMasks: back.tallMasks,
  }),
});

export const extendedPlaneswalkerLayoutConfig = extendedPlaneswalker(
  planeswalkerLayoutConfig,
  {
    base,
    tall,
    masks: { ...borderlessMasks, ...masks },
    tallMasks: { ...borderlessTallMasks, ...tallMasks },
  },
);

const transformFront: Face = {
  base: frontBase,
  tall: frontTall,
  masks: frontMasks,
  tallMasks: frontTallMasks,
};

export const extendedTransformPlaneswalkerLayoutConfig = extendedPlaneswalker(
  transformPlaneswalkerLayoutConfig,
  transformFront,
  {
    base: backBase,
    tall: backTall,
    masks: backMasks,
    tallMasks: backTallMasks,
  },
);

/** Magic Origins' backs, whose bars are light and have the circle at the left. */
export const extendedOriginTransformPlaneswalkerLayoutConfig =
  extendedPlaneswalker(
    originTransformPlaneswalkerLayoutConfig,
    transformFront,
    {
      base: originBase,
      tall: originTall,
      masks: originMasks,
      tallMasks: originTallMasks,
    },
  );

// The two modal faces have the same outline.
export const extendedMdfcPlaneswalkerLayoutConfig = extendedPlaneswalker(
  mdfcPlaneswalkerLayoutConfig,
  {
    base: mdfcFrontBase,
    tall: mdfcFrontTall,
    masks: mdfcMasks,
    tallMasks: mdfcTallMasks,
  },
  {
    base: mdfcBackBase,
    tall: mdfcBackTall,
    masks: mdfcMasks,
    tallMasks: mdfcTallMasks,
  },
);
