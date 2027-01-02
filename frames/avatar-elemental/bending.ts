import {
  type FrameColor,
  type TemplateSettingsConfig,
  type TintedImage,
} from "@cardanvil/frame-kit";

import air from "./bending/air.webp";
import avatar from "./bending/avatar.webp";
import earth from "./bending/earth.webp";
import fire from "./bending/fire.webp";
import water from "./bending/water.webp";

const images = {
  Water: water,
  Earth: earth,
  Fire: fire,
  Air: air,
  Avatar: avatar,
} as const;

type Bending = keyof typeof images;

/** What a card has until one is picked: the bending of its color's people. */
const BY_COLOR = "By Color";

const colorsOf: Record<Bending, readonly FrameColor[]> = {
  Water: ["u"],
  Earth: ["g", "l"],
  Fire: ["r"],
  Air: ["w"],
  Avatar: ["b", "m", "a", "c", "v"],
};

/**
 * The bending art on the medallion over the type line. Print chooses it by what the card shows,
 * not by its color: Aang's Iceberg is white, with water.
 */
export const bendingSettings = {
  bending: {
    type: "select",
    label: "Bending",
    helperText: "The symbol on the medallion over the type line.",
    cardOnly: true,
    defaultValue: BY_COLOR,
    options: [BY_COLOR, ...Object.keys(images), "None"],
    optionImages: images,
  },
} as const satisfies TemplateSettingsConfig;

/** Each symbol, for a card it was picked for and for one that has it by color. */
export const medallions: readonly TintedImage[] = (
  Object.keys(images) as Bending[]
).flatMap((bending) => {
  const image = {
    src: images[bending],
    x: 238,
    y: 2156,
    color: "#d9c08a",
    keepColors: true,
  } as const;
  return [
    { ...image, when: { settings: { bending } } },
    {
      ...image,
      when: {
        settings: { bending: BY_COLOR },
        frameColor: colorsOf[bending],
      },
    },
  ];
});
