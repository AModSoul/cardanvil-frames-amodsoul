import { type ManaSymbolFont } from "@cardanvil/frame-kit";

/** Each symbol as print draws it: a thin ring with the symbol in it, in one color. A hybrid is two half rings. */
export const lcarsMana: ManaSymbolFont = {
  family: "LCARS Glyph",
  symbols: {
    "{0}": [{ text: "0", color: "#a5d9dc" }],
    "{1}": [{ text: "1", color: "#a5d9dc" }],
    "{2}": [{ text: "2", color: "#a5d9dc" }],
    "{3}": [{ text: "3", color: "#a5d9dc" }],
    "{4}": [{ text: "4", color: "#a5d9dc" }],
    "{5}": [{ text: "5", color: "#a5d9dc" }],
    "{6}": [{ text: "6", color: "#a5d9dc" }],
    "{7}": [{ text: "7", color: "#a5d9dc" }],
    "{8}": [{ text: "8", color: "#a5d9dc" }],
    "{9}": [{ text: "9", color: "#a5d9dc" }],
    "{10}": [{ text: "A", color: "#a5d9dc" }],
    "{11}": [{ text: "B", color: "#a5d9dc" }],
    "{12}": [{ text: "C", color: "#a5d9dc" }],
    "{13}": [{ text: "D", color: "#a5d9dc" }],
    "{14}": [{ text: "E", color: "#a5d9dc" }],
    "{15}": [{ text: "F", color: "#a5d9dc" }],
    "{16}": [{ text: "G", color: "#a5d9dc" }],
    "{20}": [{ text: "K", color: "#a5d9dc" }],
    "{X}": [{ text: "x", color: "#a5d9dc" }],
    "{Y}": [{ text: "Y", color: "#a5d9dc" }],
    "{Z}": [{ text: "Z", color: "#a5d9dc" }],
    "{C}": [{ text: "c", color: "#a5d9dc" }],
    "{T}": [{ text: "t", color: "#a5d9dc" }],
    "{Q}": [{ text: "l", color: "#a5d9dc" }],
    "{S}": [{ text: "\u00ee", color: "#a5d9dc" }],
    "{W}": [{ text: "w", color: "#f5f1b3" }],
    "{U}": [{ text: "u", color: "#65b4e2" }],
    "{B}": [{ text: "b", color: "#7867af" }],
    "{R}": [{ text: "r", color: "#e46975" }],
    "{G}": [{ text: "g", color: "#84bb82" }],
    "{W/U}": [
      { text: "L", color: "#f5f1b3" },
      { text: "S", color: "#65b4e2" },
    ],
    "{W/B}": [
      { text: "L", color: "#f5f1b3" },
      { text: "T", color: "#7867af" },
    ],
    "{U/B}": [
      { text: "M", color: "#65b4e2" },
      { text: "T", color: "#7867af" },
    ],
    "{U/R}": [
      { text: "M", color: "#65b4e2" },
      { text: "U", color: "#e46975" },
    ],
    "{B/R}": [
      { text: "N", color: "#7867af" },
      { text: "U", color: "#e46975" },
    ],
    "{B/G}": [
      { text: "N", color: "#7867af" },
      { text: "V", color: "#84bb82" },
    ],
    "{R/G}": [
      { text: "O", color: "#e46975" },
      { text: "V", color: "#84bb82" },
    ],
    "{R/W}": [
      { text: "O", color: "#e46975" },
      { text: "R", color: "#f5f1b3" },
    ],
    "{G/W}": [
      { text: "P", color: "#84bb82" },
      { text: "R", color: "#f5f1b3" },
    ],
    "{G/U}": [
      { text: "P", color: "#84bb82" },
      { text: "S", color: "#65b4e2" },
    ],
    "{2/W}": [
      { text: "W", color: "#a5d9dc" },
      { text: "R", color: "#f5f1b3" },
    ],
    "{2/U}": [
      { text: "W", color: "#a5d9dc" },
      { text: "S", color: "#65b4e2" },
    ],
    "{2/B}": [
      { text: "W", color: "#a5d9dc" },
      { text: "T", color: "#7867af" },
    ],
    "{2/R}": [
      { text: "W", color: "#a5d9dc" },
      { text: "U", color: "#e46975" },
    ],
    "{2/G}": [
      { text: "W", color: "#a5d9dc" },
      { text: "V", color: "#84bb82" },
    ],
    "{W/P}": [{ text: "\u011c", color: "#f5f1b3" }],
    "{U/P}": [{ text: "\u011c", color: "#65b4e2" }],
    "{B/P}": [{ text: "\u011c", color: "#7867af" }],
    "{R/P}": [{ text: "\u011c", color: "#e46975" }],
    "{G/P}": [{ text: "\u011c", color: "#84bb82" }],
  },
};
