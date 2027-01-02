import { type ManaSymbolFont } from "@cardanvil/frame-kit";

/** Each pixel symbol: the disc, then what is drawn on it. The glyphs are in `fonts/ArcadeMana.ttf`. */
export const arcadeMana: ManaSymbolFont = {
  family: "Arcade Mana",
  symbols: {
    "{0}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue001", color: "#000000" },
    ],
    "{1}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue002", color: "#000000" },
    ],
    "{10}": [
      { text: "\ue003", color: "#ccc2c0" },
      { text: "\ue004", color: "#000000" },
    ],
    "{11}": [
      { text: "\ue003", color: "#ccc2c0" },
      { text: "\ue005", color: "#000000" },
    ],
    "{12}": [
      { text: "\ue003", color: "#ccc2c0" },
      { text: "\ue006", color: "#000000" },
    ],
    "{13}": [
      { text: "\ue003", color: "#ccc2c0" },
      { text: "\ue007", color: "#000000" },
    ],
    "{14}": [
      { text: "\ue003", color: "#ccc2c0" },
      { text: "\ue008", color: "#000000" },
    ],
    "{15}": [
      { text: "\ue003", color: "#ccc2c0" },
      { text: "\ue009", color: "#000000" },
    ],
    "{16}": [
      { text: "\ue003", color: "#ccc2c0" },
      { text: "\ue00a", color: "#000000" },
    ],
    "{2}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue00b", color: "#000000" },
    ],
    "{20}": [
      { text: "\ue003", color: "#ccc2c0" },
      { text: "\ue00c", color: "#000000" },
    ],
    "{2/B}": [
      { text: "\ue00d", color: "#9059a0" },
      { text: "\ue00e", color: "#ccc2c0" },
      { text: "\ue00f", color: "#000000" },
    ],
    "{2/G}": [
      { text: "\ue00e", color: "#ccc2c0" },
      { text: "\ue00d", color: "#00ba4f" },
      { text: "\ue010", color: "#000000" },
    ],
    "{2/R}": [
      { text: "\ue00e", color: "#ccc2c0" },
      { text: "\ue011", color: "#ff3730" },
      { text: "\ue012", color: "#000000" },
    ],
    "{2/U}": [
      { text: "\ue011", color: "#00a0d9" },
      { text: "\ue00e", color: "#ccc2c0" },
      { text: "\ue013", color: "#000000" },
    ],
    "{2/W}": [
      { text: "\ue00e", color: "#ccc2c0" },
      { text: "\ue014", color: "#d5ad5d" },
      { text: "\ue015", color: "#000000" },
    ],
    "{3}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue016", color: "#000000" },
    ],
    "{4}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue017", color: "#000000" },
    ],
    "{5}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue018", color: "#000000" },
    ],
    "{6}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue019", color: "#000000" },
    ],
    "{7}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue01a", color: "#000000" },
    ],
    "{8}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue01b", color: "#000000" },
    ],
    "{9}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue01c", color: "#000000" },
    ],
    "{B}": [
      { text: "\ue01d", color: "#9059a0" },
      { text: "\ue01e", color: "#000000" },
    ],
    "{B/G}": [
      { text: "\ue00d", color: "#00ba4f" },
      { text: "\ue01f", color: "#9059a0" },
      { text: "\ue020", color: "#000000" },
    ],
    "{B/R}": [
      { text: "\ue011", color: "#ff3730" },
      { text: "\ue01f", color: "#9059a0" },
      { text: "\ue021", color: "#000000" },
    ],
    "{C}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue022", color: "#000000" },
    ],
    "{C/B}": [
      { text: "\ue00d", color: "#9059a0" },
      { text: "\ue023", color: "#ccc2c0" },
      { text: "\ue024", color: "#000000" },
    ],
    "{C/G}": [
      { text: "\ue00d", color: "#00ba4f" },
      { text: "\ue023", color: "#ccc2c0" },
      { text: "\ue025", color: "#000000" },
    ],
    "{C/R}": [
      { text: "\ue011", color: "#ff3730" },
      { text: "\ue023", color: "#ccc2c0" },
      { text: "\ue026", color: "#000000" },
    ],
    "{C/U}": [
      { text: "\ue011", color: "#00a0d9" },
      { text: "\ue023", color: "#ccc2c0" },
      { text: "\ue027", color: "#000000" },
    ],
    "{C/W}": [
      { text: "\ue014", color: "#d5ad5d" },
      { text: "\ue023", color: "#ccc2c0" },
      { text: "\ue028", color: "#000000" },
    ],
    "{E}": [{ text: "\ue029", color: "#ffffff" }],
    "{G}": [
      { text: "\ue003", color: "#00b74f" },
      { text: "\ue02a", color: "#000000" },
    ],
    "{G/U}": [
      { text: "\ue011", color: "#00a0d9" },
      { text: "\ue01f", color: "#00ba4f" },
      { text: "\ue02b", color: "#000000" },
    ],
    "{G/W}": [
      { text: "\ue014", color: "#d5ad5d" },
      { text: "\ue01f", color: "#00ba4f" },
      { text: "\ue02c", color: "#000000" },
    ],
    "{B/P}": [
      { text: "\ue000", color: "#9059a0" },
      { text: "\ue02d", color: "#000000" },
    ],
    "{G/P}": [
      { text: "\ue000", color: "#00ba4f" },
      { text: "\ue02d", color: "#000000" },
    ],
    "{R/P}": [
      { text: "\ue000", color: "#ff3730" },
      { text: "\ue02d", color: "#000000" },
    ],
    "{U/P}": [
      { text: "\ue000", color: "#00a0d9" },
      { text: "\ue02d", color: "#000000" },
    ],
    "{W/P}": [
      { text: "\ue000", color: "#d5ad5d" },
      { text: "\ue02d", color: "#000000" },
    ],
    "{R}": [
      { text: "\ue003", color: "#ff3730" },
      { text: "\ue02e", color: "#000000" },
    ],
    "{R/G}": [
      { text: "\ue00d", color: "#00ba4f" },
      { text: "\ue02f", color: "#ff3730" },
      { text: "\ue030", color: "#000000" },
    ],
    "{R/W}": [
      { text: "\ue014", color: "#d5ad5d" },
      { text: "\ue02f", color: "#ff3730" },
      { text: "\ue031", color: "#000000" },
    ],
    "{S}": [
      { text: "\ue003", color: "#ccc2c0" },
      { text: "\ue032", color: "#000000" },
    ],
    "{T}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue033", color: "#000000" },
    ],
    "{U}": [
      { text: "\ue000", color: "#00a0d9" },
      { text: "\ue034", color: "#000000" },
    ],
    "{U/B}": [
      { text: "\ue00d", color: "#9059a0" },
      { text: "\ue02f", color: "#00a0d9" },
      { text: "\ue035", color: "#000000" },
    ],
    "{U/R}": [
      { text: "\ue011", color: "#ff3730" },
      { text: "\ue02f", color: "#00a0d9" },
      { text: "\ue036", color: "#000000" },
    ],
    "{W}": [
      { text: "\ue000", color: "#d5ad5d" },
      { text: "\ue037", color: "#000000" },
    ],
    "{W/B}": [
      { text: "\ue00d", color: "#9059a0" },
      { text: "\ue023", color: "#d5ad5d" },
      { text: "\ue038", color: "#000000" },
    ],
    "{W/U}": [
      { text: "\ue011", color: "#00a0d9" },
      { text: "\ue023", color: "#d5ad5d" },
      { text: "\ue039", color: "#000000" },
    ],
    "{X}": [
      { text: "\ue000", color: "#ccc2c0" },
      { text: "\ue03a", color: "#000000" },
    ],
    "{Y}": [
      { text: "\ue003", color: "#ccc2c0" },
      { text: "\ue03b", color: "#000000" },
    ],
    "{U/W}": [
      { text: "\ue011", color: "#00a0d9" },
      { text: "\ue023", color: "#d5ad5d" },
      { text: "\ue039", color: "#000000" },
    ],
    "{B/W}": [
      { text: "\ue00d", color: "#9059a0" },
      { text: "\ue023", color: "#d5ad5d" },
      { text: "\ue038", color: "#000000" },
    ],
    "{B/U}": [
      { text: "\ue00d", color: "#9059a0" },
      { text: "\ue02f", color: "#00a0d9" },
      { text: "\ue035", color: "#000000" },
    ],
    "{R/U}": [
      { text: "\ue011", color: "#ff3730" },
      { text: "\ue02f", color: "#00a0d9" },
      { text: "\ue036", color: "#000000" },
    ],
    "{R/B}": [
      { text: "\ue011", color: "#ff3730" },
      { text: "\ue01f", color: "#9059a0" },
      { text: "\ue021", color: "#000000" },
    ],
    "{G/B}": [
      { text: "\ue00d", color: "#00ba4f" },
      { text: "\ue01f", color: "#9059a0" },
      { text: "\ue020", color: "#000000" },
    ],
    "{W/R}": [
      { text: "\ue014", color: "#d5ad5d" },
      { text: "\ue02f", color: "#ff3730" },
      { text: "\ue031", color: "#000000" },
    ],
    "{G/R}": [
      { text: "\ue00d", color: "#00ba4f" },
      { text: "\ue02f", color: "#ff3730" },
      { text: "\ue030", color: "#000000" },
    ],
    "{W/G}": [
      { text: "\ue014", color: "#d5ad5d" },
      { text: "\ue01f", color: "#00ba4f" },
      { text: "\ue02c", color: "#000000" },
    ],
    "{U/G}": [
      { text: "\ue011", color: "#00a0d9" },
      { text: "\ue01f", color: "#00ba4f" },
      { text: "\ue02b", color: "#000000" },
    ],
  },
};
