import {
  Frame,
  TemplateSettingConfig,
  TemplateSettingsConfig,
} from "@cardanvil/frame-kit";
import {
  omit,
  withCollectorInfoDefaults,
  withSettingsDefaults,
} from "@cardanvil/frame-kit";

import { adventureLayoutConfig } from "./adventure/config";
import { aftermathLayoutConfig } from "./aftermath/config";
import { battleLayoutConfig } from "./battle/config";
import { caseLayoutConfig, classLayoutConfig } from "./caseClass/config";
import { defaultCollectorInfoBounds } from "./collectorInfo";
import { extendedFrameConfig } from "./extended";
import extendedPreview from "./extended/preview.jpg";
import { flipLayoutConfig } from "./flip/config";
import { levelerLayoutConfig } from "./leveler/config";
import { mdfcLayoutConfig } from "./mdfc/config";
import { meldBackSettings, meldLayoutConfig } from "./meld/config";
import { mutateLayoutConfig } from "./mutate/config";
import { omenLayoutConfig } from "./omen/config";
import oversizedPreview from "./oversized/preview.jpg";
import { planeswalkerLayoutConfig } from "./planewalker/config";
import { mdfcPlaneswalkerLayoutConfig } from "./planewalker/mdfc/config";
import { meldPlaneswalkerLayoutConfig } from "./planewalker/meld/config";
import {
  originTransformPlaneswalkerLayoutConfig,
  transformPlaneswalkerLayoutConfig,
} from "./planewalker/transform/config";
import { prepareLayoutConfig } from "./prepare/config";
import preview from "./preview.jpg";
import { prototypeLayoutConfig } from "./prototype/config";
import { normalLayoutConfig } from "./regular/config";
import { roomLayoutConfig } from "./room/config";
import { sagaLayoutConfig } from "./saga/config";
import { sagaCreatureLayoutConfig } from "./saga/creature/config";
import { sagaTransformCreatureLayoutConfig } from "./saga/creature/transform/config";
import { sagaTransformLayoutConfig } from "./saga/transform";
import {
  adventureStyleSettings,
  omenStyleSettings,
  prepareStyleSettings,
} from "./spellStyles";
import { splitFuseLayoutConfig, splitLayoutConfig } from "./split/config";
import { stationLayoutConfig } from "./station/config";
import {
  tokenLayoutConfig,
  tokenShortLayoutConfig,
  tokenSizeSettings,
  tokenTextlessLayoutConfig,
} from "./token/config";
import { transformLayoutConfig } from "./transform/config";

/**
 * Whether an enchantment's name bar has stars through it. Printed tokens are
 * the only cards that do.
 */
const nyxTitle = {
  type: "select",
  label: "Starry Name Bar",
  defaultValue: "tokens only",
  options: ["off", "tokens only", "all enchantments"],
} as const satisfies TemplateSettingConfig;

export const defaultSettings = {
  useNyxBorder: {
    type: "boolean",
    label: "Use Nyx Border For Enchantments",
    defaultValue: true,
  },
  /** The rays and the point on the name bar of a card with a miracle cost. */
  useMiracleFrame: {
    type: "boolean",
    label: "Use Miracle Frame For Miracle Cards",
    defaultValue: true,
  },
  /** What a companion has inside its crown. */
  useCompanionCrown: {
    type: "boolean",
    label: "Use Companion Crown For Companions",
    defaultValue: true,
  },
  /** The mana symbol a basic land has in its text box in place of rules. */
  useBasicLandMark: {
    type: "boolean",
    label: "Show Mana Symbol On Basic Lands",
    helperText:
      "Off, a basic land has its reminder text there instead, as any land does.",
    defaultValue: true,
  },
  nyxTitle,
  /**
   * Off by default: `masks.border` colors only the region outside the
   * collector strip, and turning this on swaps in `masks.borderFull` to color
   * the whole ring.
   */
  useFullBorder: {
    type: "boolean",
    label: "Color Entire Border",
    helperText:
      "Extends the border color across the collector strip, which is left uncolored by default.",
    defaultValue: false,
  },
} as const satisfies TemplateSettingsConfig;

export const sagaSettings = {
  useNyxBorder: {
    type: "boolean",
    label: "Use Nyx Border",
    defaultValue: true,
  },
} as const satisfies TemplateSettingsConfig;

const config = {
  layouts: {
    normal: withCollectorInfoDefaults(
      normalLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    adventure: withCollectorInfoDefaults(
      { ...adventureLayoutConfig, templateSettings: adventureStyleSettings },
      defaultCollectorInfoBounds,
    ),
    omen: withCollectorInfoDefaults(
      { ...omenLayoutConfig, templateSettings: omenStyleSettings },
      defaultCollectorInfoBounds,
    ),
    prepare: withCollectorInfoDefaults(
      { ...prepareLayoutConfig, templateSettings: prepareStyleSettings },
      defaultCollectorInfoBounds,
    ),
    token: withCollectorInfoDefaults(
      { ...tokenShortLayoutConfig, templateSettings: tokenSizeSettings },
      defaultCollectorInfoBounds,
    ),
    mutate: withCollectorInfoDefaults(
      mutateLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    prototype: withCollectorInfoDefaults(
      prototypeLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    leveler: withCollectorInfoDefaults(
      levelerLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    normal_station: withCollectorInfoDefaults(
      stationLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    normal_planeswalker: withCollectorInfoDefaults(
      planeswalkerLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    saga: withSettingsDefaults(
      withCollectorInfoDefaults(
        sagaLayoutConfig,
        // The saga's `border` mask does cover the collector strip, so it
        // takes the helper's on-border default rather than the rule above.
        omit(defaultCollectorInfoBounds, ["overrides"]),
      ),
      sagaSettings,
    ),
    saga_creature: withCollectorInfoDefaults(
      sagaCreatureLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    // A Saga on either face; the other is drawn as `transform` draws it.
    saga_transform: withCollectorInfoDefaults(
      sagaTransformLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    saga_transform_creature: withCollectorInfoDefaults(
      sagaTransformCreatureLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    class: withCollectorInfoDefaults(
      classLayoutConfig,
      // As the Saga's, whose `border` mask these share.
      omit(defaultCollectorInfoBounds, ["overrides"]),
    ),
    case: withCollectorInfoDefaults(
      caseLayoutConfig,
      omit(defaultCollectorInfoBounds, ["overrides"]),
    ),
    transform: withCollectorInfoDefaults(
      transformLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    // Its front alone is the battle; `transform` draws a planeswalker back.
    battle: withCollectorInfoDefaults(
      battleLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    split: withCollectorInfoDefaults(
      splitLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    split_fuse: withCollectorInfoDefaults(
      splitFuseLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    room: withCollectorInfoDefaults(
      roomLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    aftermath: withCollectorInfoDefaults(
      aftermathLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    flip: withCollectorInfoDefaults(
      flipLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    modal_dfc: withCollectorInfoDefaults(
      mdfcLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    // Its front is a part of a meld card, and its back the card they make, or
    // the half of it a part has on its back.
    meld: withCollectorInfoDefaults(
      meldLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    meld_planeswalker: withCollectorInfoDefaults(
      meldPlaneswalkerLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    // The planeswalker face of a double-faced planeswalker; its other face,
    // when it is not one, is drawn through `transform` or `modal_dfc`.
    transform_planeswalker: withCollectorInfoDefaults(
      transformPlaneswalkerLayoutConfig,
      defaultCollectorInfoBounds,
    ),
    modal_dfc_planeswalker: withCollectorInfoDefaults(
      mdfcPlaneswalkerLayoutConfig,
      defaultCollectorInfoBounds,
    ),
  },
  alternateLayouts: {
    // Named by the Adventure, Omen and Prepare layouts' own settings, which
    // draw one as another of them is printed.
    storybook: {
      omen: withCollectorInfoDefaults(
        adventureLayoutConfig,
        defaultCollectorInfoBounds,
      ),
      prepare: withCollectorInfoDefaults(
        adventureLayoutConfig,
        defaultCollectorInfoBounds,
      ),
    },
    omen: {
      adventure: withCollectorInfoDefaults(
        omenLayoutConfig,
        defaultCollectorInfoBounds,
      ),
      prepare: withCollectorInfoDefaults(
        omenLayoutConfig,
        defaultCollectorInfoBounds,
      ),
    },
    prepare: {
      adventure: withCollectorInfoDefaults(
        prepareLayoutConfig,
        defaultCollectorInfoBounds,
      ),
      omen: withCollectorInfoDefaults(
        prepareLayoutConfig,
        defaultCollectorInfoBounds,
      ),
    },
    // Named by the token layout's own setting.
    normal: {
      token: withCollectorInfoDefaults(
        tokenLayoutConfig,
        defaultCollectorInfoBounds,
      ),
    },
    textless: {
      token: withCollectorInfoDefaults(
        tokenTextlessLayoutConfig,
        defaultCollectorInfoBounds,
      ),
    },
    // Named for a frame effect: cards that have it are drawn with these.
    originpwdfc: {
      transform_planeswalker: withCollectorInfoDefaults(
        originTransformPlaneswalkerLayoutConfig,
        defaultCollectorInfoBounds,
      ),
    },
  },
} as const satisfies Frame["config"];

const templateSettings = {
  ...defaultSettings,
  ...meldBackSettings,
  // Not in `defaultSettings`: the Extended Art frame has crowns of its own,
  // which carry the banner whatever this says.
  useNicknameCrown: {
    type: "boolean",
    label: "Join Nickname Banner To Crown",
    helperText:
      "A legendary card's nickname banner is drawn as part of its crown. Off, it is the plain banner under the crown.",
    defaultValue: true,
  },
  useNoBorder: {
    type: "boolean",
    label: "No Border",
    helperText: "Cuts away the border so the art runs to the card edge.",
    defaultValue: false,
  },
} as const satisfies TemplateSettingsConfig;

/** The DPI M15's art is drawn at for an ordinary card. */
const CARD_DPI = 1200;

/** How much larger an oversized card's frame is printed than an ordinary one's. */
const OVERSIZED_SCALE = 1.43;

/**
 * An oversized card, as the built-in Oversized frame prints M15: the ordinary
 * frame enlarged, and set a little above the card's middle.
 */
const oversizedPrintSize = {
  widthMm: 88,
  heightMm: 126,
  dpi: CARD_DPI / OVERSIZED_SCALE,
  bleedTopMm: 5.08,
} as const satisfies Frame["config"]["printSize"];

/**
 * Universes Beyond: M15's layouts, with the frame cards from other worlds are
 * printed in. The boxes, masks and icons are M15's; the frame art is its own.
 */
export const universesBeyondFrame = {
  name: "Universes Beyond",
  description:
    "The frame of cards from other worlds, for ordinary cards, planeswalkers, tokens, sagas, double-faced and split cards, and more.",
  previewImage: preview,
  config,
  templateSettings,
  tags: ["Universes Beyond"],
  variants: {
    extended: {
      name: "Universes Beyond Extended Art",
      description:
        "The Universes Beyond frame, its art out to the card's sides.",
      previewImage: extendedPreview,
      tags: ["Universes Beyond", "Extended Art"],
      config: extendedFrameConfig,
      templateSettings: {
        ...defaultSettings,
        useNoBorder: templateSettings.useNoBorder,
      },
    },
    oversized: {
      name: "Universes Beyond Oversized",
      description: "The Universes Beyond frame on an oversized card.",
      previewImage: oversizedPreview,
      tags: ["Universes Beyond", "Oversized"],
      config: { ...config, printSize: oversizedPrintSize },
      // The back of a meld card's part is always the full card at this size,
      // which is the one it has with both halves together.
      templateSettings: omit(templateSettings, ["useFullMeldBack"]),
    },
  },
} as const satisfies Frame;
