import {
  type Frame,
  type LayoutConfig,
  type RenderCondition,
} from "@cardanvil/frame-kit";

import * as base from "./base";
import { boxes } from "./boxes";
import lobbyCardFont from "./fonts/LobbyCard.ttf";
import lobbyTextItalic from "./fonts/LobbyText-Italic.ttf";
import lobbyTextFont from "./fonts/LobbyText-Regular.ttf";
import foot from "./foot.webp";
import * as masks from "./masks";
import preview from "./preview.png";
import * as pt from "./pt";

const twoColor = {
  pinlines: { 1: ["w", "u", "b", "r", "g"] },
} as const satisfies RenderCondition;

const INK = "#1f1c1a";
/** Print's symbols are flat, in stronger colors than usual. */
const manaSymbols: LayoutConfig["manaSymbols"] = {
  colors: {
    W: "#a38a4c",
    U: "#1293c4",
    B: "#8272ae",
    R: "#d6362f",
    G: "#5d9f76",
    C: "#85878a",
  },
  glyphColors: { W: INK, U: INK, B: INK, R: INK, G: INK, C: INK },
};

/**
 * The lobby card of the original series, from Magic: The Gathering | Star Trek: flat color on
 * soft paper, with the ship flying off the corner.
 *
 * Redrawn rather than enlarged: every edge is a straight line measured on print, and the dots and
 * the ship are cut clean. The land's colors are made, as print has no land in it.
 */
export const lobbyCardFrame = {
  name: "Lobby Card",
  description:
    "The original series lobby card frame from Magic: The Gathering | Star Trek.",
  previewImage: preview,
  tags: ["Showcase", "Star Trek"],
  fonts: [
    {
      family: "Lobby Card",
      src: lobbyCardFont,
      postScriptName: "LobbyCard-Regular",
    },
    {
      family: "Lobby Text",
      src: lobbyTextFont,
      postScriptName: "LobbyText-Regular",
    },
    {
      family: "Lobby Text",
      src: lobbyTextItalic,
      style: "italic",
      postScriptName: "LobbyText-Italic",
    },
  ],
  config: {
    layouts: {
      normal: {
        boxes,
        manaSymbols,
        frameAssets: { base, land: base, pt },
        masks,
        // Print halves the card's body and keeps the name's band gold.
        sectionColors: [
          {
            sections: ["base"],
            color: { from: "pinlines" },
            when: twoColor,
          },
          {
            sections: ["titleAndType", "pt"],
            color: "l",
            when: { ...twoColor, frameColor: "l" },
          },
          { sections: ["titleAndType", "pt"], color: "m", when: twoColor },
        ],
        // The foot of a two-color card is one gray across.
        tintedImages: [
          { src: foot, x: 0, y: 3980, color: "#312f30", when: twoColor },
        ],
      },
    },
  },
} as const satisfies Frame;
