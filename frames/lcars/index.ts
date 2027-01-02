import {
  type Frame,
  type LayoutConfig,
  type TintedImage,
} from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes, fullArtBoxes } from "./boxes";
import lcarsGlyph from "./fonts/LCARSGlyph.ttf";
import starshipItalic from "./fonts/StarshipCaps-Italic.ttf";
import starshipCaps from "./fonts/StarshipCaps-Regular.ttf";
import * as fullArt from "./full-art";
import * as duals from "./full-art/duals";
import { lcarsMana } from "./mana";
import preview from "./preview.png";
import * as pt from "./pt";

const LAYOUT = { rules: "Rules Text", fullArt: "Full Art" } as const;
const COLORS = ["w", "u", "b", "r", "g"] as const;

/** A land's own colors: one of them, then the pair, each half of the card in its own. */
const landColors: TintedImage[] = [
  ...COLORS.map((color) => ({
    src: fullArt[color],
    x: 0,
    y: 0,
    color: "#ffffff",
    keepColors: true,
    when: { frameColor: "l" as const, pinlines: { 0: color } },
  })),
  ...Object.entries(duals).flatMap(([pair, src]) => {
    const [first, second] = COLORS.filter((color) => pair.includes(color));
    return [
      [first, second],
      [second, first],
    ].map(([a, b]) => ({
      src,
      x: 0,
      y: 0,
      color: "#ffffff",
      keepColors: true,
      when: { frameColor: "l" as const, pinlines: { 0: a, 1: b } },
    }));
  }),
];

const manaSymbols = { font: lcarsMana } as const;

/** As the dual lands are printed: art to the foot, and no rules text. */
const fullArtLayout: LayoutConfig = {
  boxes: fullArtBoxes,
  frameAssets: { base: fullArt, land: fullArt },
  tintedImages: landColors,
  manaSymbols,
};

/**
 * The ship's computer of The Next Generation, from Magic: The Gathering | Star Trek (TRK 363-401).
 *
 * Every shape is flat and drawn, not enlarged. The bars began as KarbonatErol's Proxyshop templates
 * and were moved onto print, as were the mana symbols; the lettering is Bebas Neue, narrowed and
 * spaced as print has it. Land's colors are made, as print's lands are all of two colors.
 */
export const lcarsFrame = {
  name: "LCARS",
  description:
    "The starship computer frame from Magic: The Gathering | Star Trek, with the full-art frame of its dual lands.",
  previewImage: preview,
  tags: ["Showcase", "Star Trek"],
  fonts: [
    {
      family: "Starship Caps",
      src: starshipCaps,
      postScriptName: "StarshipCaps-Regular",
    },
    {
      family: "Starship Caps",
      src: starshipItalic,
      style: "italic",
      postScriptName: "StarshipCaps-Italic",
    },
    { family: "LCARS Glyph", src: lcarsGlyph },
  ],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: base, pt },
        manaSymbols,
        // Print's two-color cards are gold, hybrids too.
        sectionColors: [
          {
            sections: ["base", "pt"],
            color: "m",
            when: {
              pinlines: { 1: [...COLORS] },
              frameColor: [...COLORS, "m", "c", "a", "v"],
            },
          },
        ],
        templateSettings: {
          lcarsLayout: {
            type: "select",
            label: "Text Box",
            helperText:
              "Full Art is the frame of the printed dual lands, with no room for rules text.",
            defaultValue: LAYOUT.rules,
            options: Object.values(LAYOUT),
          },
        },
      },
    },
    alternateLayouts: { [LAYOUT.fullArt]: { normal: fullArtLayout } },
  },
} as const satisfies Frame;
