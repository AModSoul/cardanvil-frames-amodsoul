import {
  Frame,
  LayoutConfig,
  TemplateSettingsConfig,
  withCollectorInfoDefaults,
} from "@cardanvil/frame-kit";

import { defaultCollectorInfoBounds } from "../collectorInfo";
import {
  adventureStyleSettings,
  omenStyleSettings,
  prepareStyleSettings,
} from "../spellStyles";
import {
  extendedAdventureLayoutConfig,
  extendedLevelerLayoutConfig,
  extendedMdfcLayoutConfig,
  extendedMutateLayoutConfig,
  extendedNormalLayoutConfig,
  extendedOmenLayoutConfig,
  extendedPrepareLayoutConfig,
  extendedPrototypeLayoutConfig,
  extendedStationLayoutConfig,
  extendedTransformLayoutConfig,
} from "./config";

const layout = (
  config: LayoutConfig,
  templateSettings?: TemplateSettingsConfig,
) =>
  withCollectorInfoDefaults(
    templateSettings ? { ...config, templateSettings } : config,
    defaultCollectorInfoBounds,
  );

/** The layouts extended art is printed on, planeswalkers aside. */
export const extendedFrameConfig: Frame["config"] = {
  layouts: {
    normal: layout(extendedNormalLayoutConfig),
    adventure: layout(extendedAdventureLayoutConfig, adventureStyleSettings),
    omen: layout(extendedOmenLayoutConfig, omenStyleSettings),
    prepare: layout(extendedPrepareLayoutConfig, prepareStyleSettings),
    mutate: layout(extendedMutateLayoutConfig),
    prototype: layout(extendedPrototypeLayoutConfig),
    leveler: layout(extendedLevelerLayoutConfig),
    normal_station: layout(extendedStationLayoutConfig),
    transform: layout(extendedTransformLayoutConfig),
    modal_dfc: layout(extendedMdfcLayoutConfig),
  },
  alternateLayouts: {
    // Named by the Adventure, Omen and Prepare layouts' own settings.
    storybook: {
      omen: layout(extendedAdventureLayoutConfig),
      prepare: layout(extendedAdventureLayoutConfig),
    },
    omen: {
      adventure: layout(extendedOmenLayoutConfig),
      prepare: layout(extendedOmenLayoutConfig),
    },
    prepare: {
      adventure: layout(extendedPrepareLayoutConfig),
      omen: layout(extendedPrepareLayoutConfig),
    },
  },
};
