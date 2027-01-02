import { type ManaSymbolFont } from "@cardanvil/frame-kit";

/**
 * Print's hexagons, a layer at a time: the dark plate, its color, and the symbol. A hybrid is a
 * larger plate in two halves. The skull, flame, sun, 1 and 2 are traced from print; the other
 * numbers are drawn to go with them.
 */
export const klingonMana: ManaSymbolFont = {
  family: "Klingon Pips",
  symbols: {
    "{0}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "0", color: "#231f20" },
    ],
    "{1}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "1", color: "#231f20" },
    ],
    "{2}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "2", color: "#231f20" },
    ],
    "{3}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "3", color: "#231f20" },
    ],
    "{4}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "4", color: "#231f20" },
    ],
    "{5}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "5", color: "#231f20" },
    ],
    "{6}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "6", color: "#231f20" },
    ],
    "{7}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "7", color: "#231f20" },
    ],
    "{8}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "8", color: "#231f20" },
    ],
    "{9}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "9", color: "#231f20" },
    ],
    "{10}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "A", color: "#231f20" },
    ],
    "{11}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "B", color: "#231f20" },
    ],
    "{12}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "C", color: "#231f20" },
    ],
    "{13}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "D", color: "#231f20" },
    ],
    "{14}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "E", color: "#231f20" },
    ],
    "{15}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "F", color: "#231f20" },
    ],
    "{16}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "G", color: "#231f20" },
    ],
    "{20}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "K", color: "#231f20" },
    ],
    "{X}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "X", color: "#231f20" },
    ],
    "{Y}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "Y", color: "#231f20" },
    ],
    "{Z}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "Z", color: "#231f20" },
    ],
    "{C}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "c", color: "#231f20" },
    ],
    "{T}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "t", color: "#231f20" },
    ],
    "{Q}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "l", color: "#231f20" },
    ],
    "{S}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "s", color: "#231f20" },
    ],
    "{W}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#fffde0" },
      { text: "w", color: "#231f20" },
    ],
    "{U}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#469fe8" },
      { text: "u", color: "#231f20" },
    ],
    "{B}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "b", color: "#231f20" },
    ],
    "{R}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#f04324" },
      { text: "r", color: "#231f20" },
    ],
    "{G}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#54b264" },
      { text: "g", color: "#231f20" },
    ],
    "{W/U}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#fffde0" },
      { text: "k", color: "#469fe8" },
      { text: "\u00e0", color: "#231f20" },
      { text: "\u00f1", color: "#231f20" },
    ],
    "{W/B}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#fffde0" },
      { text: "k", color: "#a6a6a8" },
      { text: "\u00e0", color: "#231f20" },
      { text: "\u00f2", color: "#231f20" },
    ],
    "{U/B}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#469fe8" },
      { text: "k", color: "#a6a6a8" },
      { text: "\u00e1", color: "#231f20" },
      { text: "\u00f2", color: "#231f20" },
    ],
    "{U/R}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#469fe8" },
      { text: "k", color: "#f04324" },
      { text: "\u00e1", color: "#231f20" },
      { text: "\u00f3", color: "#231f20" },
    ],
    "{B/R}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#a6a6a8" },
      { text: "k", color: "#f04324" },
      { text: "\u00e2", color: "#231f20" },
      { text: "\u00f3", color: "#231f20" },
    ],
    "{B/G}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#a6a6a8" },
      { text: "k", color: "#54b264" },
      { text: "\u00e2", color: "#231f20" },
      { text: "\u00f4", color: "#231f20" },
    ],
    "{R/G}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#f04324" },
      { text: "k", color: "#54b264" },
      { text: "\u00e3", color: "#231f20" },
      { text: "\u00f4", color: "#231f20" },
    ],
    "{R/W}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#f04324" },
      { text: "k", color: "#fffde0" },
      { text: "\u00e3", color: "#231f20" },
      { text: "\u00f0", color: "#231f20" },
    ],
    "{G/W}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#54b264" },
      { text: "k", color: "#fffde0" },
      { text: "\u00e4", color: "#231f20" },
      { text: "\u00f0", color: "#231f20" },
    ],
    "{G/U}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#54b264" },
      { text: "k", color: "#469fe8" },
      { text: "\u00e4", color: "#231f20" },
      { text: "\u00f1", color: "#231f20" },
    ],
    "{2/W}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#a6a6a8" },
      { text: "k", color: "#fffde0" },
      { text: "\u00e5", color: "#231f20" },
      { text: "\u00f0", color: "#231f20" },
    ],
    "{2/U}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#a6a6a8" },
      { text: "k", color: "#469fe8" },
      { text: "\u00e5", color: "#231f20" },
      { text: "\u00f1", color: "#231f20" },
    ],
    "{2/B}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#a6a6a8" },
      { text: "k", color: "#a6a6a8" },
      { text: "\u00e5", color: "#231f20" },
      { text: "\u00f2", color: "#231f20" },
    ],
    "{2/R}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#a6a6a8" },
      { text: "k", color: "#f04324" },
      { text: "\u00e5", color: "#231f20" },
      { text: "\u00f3", color: "#231f20" },
    ],
    "{2/G}": [
      { text: "J", color: "#231f20" },
      { text: "j", color: "#a6a6a8" },
      { text: "k", color: "#54b264" },
      { text: "\u00e5", color: "#231f20" },
      { text: "\u00f4", color: "#231f20" },
    ],
    "{W/P}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#fffde0" },
      { text: "p", color: "#231f20" },
    ],
    "{U/P}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#469fe8" },
      { text: "p", color: "#231f20" },
    ],
    "{B/P}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#a6a6a8" },
      { text: "p", color: "#231f20" },
    ],
    "{R/P}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#f04324" },
      { text: "p", color: "#231f20" },
    ],
    "{G/P}": [
      { text: "H", color: "#231f20" },
      { text: "h", color: "#54b264" },
      { text: "p", color: "#231f20" },
    ],
  },
};
