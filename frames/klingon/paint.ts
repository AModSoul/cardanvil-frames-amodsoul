import { type CardColors, type TintedImage } from "@cardanvil/frame-kit";

import * as metal from "./metal";

/**
 * The metal in each color: the edges, then the four tints of the triangles. Print has white, black
 * and red; the others are made to go with them.
 */
const tints = {
  edge: {
    w: "#f0f2eb",
    u: "#2680cc",
    b: "#4a4a4c",
    r: "#ee4322",
    g: "#34944a",
    m: "#d8aa48",
    a: "#a8b4be",
    c: "#a8b4be",
    l: "#9e7a5c",
    v: "#a8b4be",
  },
  dim: {
    w: "#a6a08b",
    u: "#1a5896",
    b: "#58585a",
    r: "#b92628",
    g: "#206834",
    m: "#a27a2c",
    a: "#707c88",
    c: "#707c88",
    l: "#70543e",
    v: "#707c88",
  },
  mid: {
    w: "#c8c5af",
    u: "#2a8adc",
    b: "#777779",
    r: "#ec2b26",
    g: "#389e50",
    m: "#daae52",
    a: "#9ca8b4",
    c: "#9ca8b4",
    l: "#a28062",
    v: "#9ca8b4",
  },
  dark: {
    w: "#7c775d",
    u: "#0e3664",
    b: "#414143",
    r: "#781218",
    g: "#103e20",
    m: "#6a4e1c",
    a: "#4a545e",
    c: "#4a545e",
    l: "#483426",
    v: "#4a545e",
  },
  light: {
    w: "#f0f2eb",
    u: "#54a8ea",
    b: "#959598",
    r: "#f04328",
    g: "#62ba6e",
    m: "#ecca76",
    a: "#cad4dc",
    c: "#cad4dc",
    l: "#c4a484",
    v: "#cad4dc",
  },
} satisfies Record<string, CardColors["palette"]>;

/** A card of two colors has its first on the left of each edge and its second on the right. */
const side = (palette: CardColors["palette"], part: 0 | 1) => ({
  palette,
  maxParts: 2,
  part,
});

/** Flat metal, drawn once and painted in the card's colors. */
export const tintedImages: TintedImage[] = [
  { src: metal.first, x: 143, y: 278, color: side(tints.edge, 0) },
  { src: metal.firstA, x: 183, y: 2312, color: side(tints.dim, 0) },
  { src: metal.firstB, x: 268, y: 2310, color: side(tints.mid, 0) },
  { src: metal.firstC, x: 352, y: 2312, color: side(tints.dark, 0) },
  { src: metal.firstD, x: 183, y: 2312, color: side(tints.light, 0) },
  { src: metal.second, x: 790, y: 243, color: side(tints.edge, 1) },
  { src: metal.secondA, x: 2404, y: 119, color: side(tints.dim, 1) },
  { src: metal.secondB, x: 2489, y: 117, color: side(tints.mid, 1) },
  { src: metal.secondC, x: 2574, y: 119, color: side(tints.dark, 1) },
  { src: metal.secondD, x: 2915, y: 119, color: side(tints.light, 1) },
  {
    src: metal.plate,
    x: 2402,
    y: 3820,
    color: "#000000",
    showWith: "powerToughness",
  },
  {
    src: metal.plateEdge,
    x: 2402,
    y: 3820,
    color: side(tints.edge, 1),
    showWith: "powerToughness",
  },
  {
    src: metal.plateCorner,
    x: 2777,
    y: 3914,
    color: side(tints.edge, 0),
    showWith: "powerToughness",
  },
];
