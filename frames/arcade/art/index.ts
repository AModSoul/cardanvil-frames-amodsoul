// Where each picture goes on the sheet. Written by the builder, from print's own grid of cells.
import accents from "./accents.webp";
import aprilOneil from "./characters/april-oneil.webp";
import bebop from "./characters/bebop.webp";
import caseyJones from "./characters/casey-jones.webp";
import donatello from "./characters/donatello.webp";
import krang from "./characters/krang.webp";
import leonardo from "./characters/leonardo.webp";
import michelangelo from "./characters/michelangelo.webp";
import mouser from "./characters/mouser.webp";
import pizza from "./characters/pizza.webp";
import raphael from "./characters/raphael.webp";
import rocksteady from "./characters/rocksteady.webp";
import shredder from "./characters/shredder.webp";
import splinter from "./characters/splinter.webp";
import superCombo from "./characters/super-combo.webp";
import theTurtles from "./characters/the-turtles.webp";
import lines from "./lines.webp";
import plateAccents from "./plate-accents.webp";
import plateBlack from "./plate-black.webp";
import plateLines from "./plate-lines.webp";
import plateWhite from "./plate-white.webp";
export { default as frame } from "./frame.webp";

export const shapes = {
  lines: { src: lines, x: 264, y: 284 },
  accents: { src: accents, x: 264, y: 328 },
  plateBlack: { src: plateBlack, x: 2557, y: 3757 },
  plateWhite: { src: plateWhite, x: 2513, y: 3712 },
  plateLines: { src: plateLines, x: 2491, y: 3690 },
  plateAccents: { src: plateAccents, x: 2491, y: 3735 },
} as const;

/** The little characters, by the name the card setting lists them under. */
export const characters = {
  Leonardo: { src: leonardo, x: 289, y: 2083 },
  Raphael: { src: raphael, x: 254, y: 2153 },
  Donatello: { src: donatello, x: 216, y: 2130 },
  Michelangelo: { src: michelangelo, x: 210, y: 2129 },
  "The Turtles": { src: theTurtles, x: 288, y: 1936 },
  "April O'Neil": { src: aprilOneil, x: 258, y: 2081 },
  Splinter: { src: splinter, x: 260, y: 1950 },
  "Casey Jones": { src: caseyJones, x: 282, y: 1970 },
  Shredder: { src: shredder, x: 286, y: 2000 },
  Krang: { src: krang, x: 256, y: 2134 },
  Bebop: { src: bebop, x: 238, y: 1972 },
  Rocksteady: { src: rocksteady, x: 239, y: 2063 },
  Mouser: { src: mouser, x: 262, y: 2062 },
  Pizza: { src: pizza, x: 327, y: 1996 },
  "Super Combo": { src: superCombo, x: 239, y: 2084 },
} as const;
