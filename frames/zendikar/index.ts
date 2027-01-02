import { type Frame, FRAME_COLORS } from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes, modalBoxes, modalBackBoxes } from "./boxes";
import * as crown from "./crown";
import edges from "./edges.webp";
import * as masks from "./masks";
import * as iconBack from "./modal/iconBack";
import * as iconFront from "./modal/iconFront";
import line from "./modal/line.webp";
import shade from "./modal/shade.webp";
import * as stone from "./modal/stone";
import * as tabBack from "./modal/tabBack";
import * as tabFront from "./modal/tabFront";
import preview from "./preview.png";
import * as pt from "./pt";
import tintLeft from "./tintLeft.webp";
import tintRight from "./tintRight.webp";

/** The text box's tint. */
const TINT = {
  w: "#5f5f5f",
  u: "#0075be",
  b: "#272624",
  r: "#763f3a",
  g: "#007b43",
  m: "#827b62",
  a: "#505251",
  l: "#695d54",
  c: "#505251",
  v: "#505251",
};
/** The lines round the bars and the box. */
const LINE = {
  w: "#fdfcfa",
  u: "#0075be",
  b: "#272624",
  r: "#ee3a28",
  g: "#007b43",
  m: "#f7d667",
  a: "#a3a096",
  l: "#b29676",
  c: "#d4d2cd",
  v: "#a3a096",
};

const box = { x: 340, y: 2740 } as const;
/** The two halves of the tint come to 60% together wherever they mix, so a card of one color has no seam. */
const tint = [
  { src: tintLeft, ...box, color: { palette: TINT, maxParts: 2, part: 0 } },
  { src: tintRight, ...box, color: { palette: TINT, maxParts: 2, part: 1 } },
  { src: edges, ...box, color: "#ffffff", keepColors: true },
] as const;

/** What a modal face has in place of the name bar's left end. */
const point = [
  ...FRAME_COLORS.map((color) => ({
    src: stone[color],
    x: 0,
    y: 0,
    color: "#000000",
    keepColors: true,
    when: { frameColor: color },
  })),
  { src: shade, x: 0, y: 0, color: "#000000" },
  { src: line, x: 0, y: 0, color: { palette: LINE, maxParts: 2, part: 0 } },
];

const landStone = [
  { sections: ["base"], color: "l", when: { frameColor: "l" } },
] as const;

const shared = { base, land: base, pt } as const;

/**
 * Zendikar's hedrons over the corners of the picture, as Zendikar Rising has them (ZNR 290-313) and the plane's
 * legends in Multiverse Legends (MUL 25 and 63).
 *
 * The text box shows the stone and the picture through a tint, which two colors share: gold's stone and bars, and
 * each color's lines and half of the tint. A modal card's faces have a diamond before the name, and a tab at the
 * foot that names the other side.
 */
export const zendikarFrame = {
  name: "Zendikar Hedron",
  description:
    "The hedron showcase frame of Zendikar Rising, with its modal double-faced cards.",
  previewImage: preview,
  tags: ["Showcase", "Zendikar Rising", "Multiverse Legends"],
  config: {
    layouts: {
      normal: {
        boxes,
        frameAssets: { base, land: base, crown: { base: crown }, pt },
        masks,
        crownConfig: { x: 232, y: 240 },
        // A land is set in the land's stone, whatever colors its lines and its bars are.
        sectionColors: landStone,
        tintedImages: tint,
      },
      modal_dfc: {
        boxes: modalBoxes,
        frameAssets: {
          ...shared,
          dfcIconColorSet: iconFront,
          flipside: tabFront,
        },
        masks,
        sectionColors: landStone,
        backBoxes: modalBackBoxes,
        backFrameAssets: {
          ...shared,
          dfcIconColorSet: iconBack,
          flipside: tabBack,
        },
        backMasks: masks,
        tintedImages: [...tint, ...point],
      },
    },
  },
} as const satisfies Frame;
