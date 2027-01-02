import { type TintedImage } from "@cardanvil/frame-kit";

import * as art from "./masthead/index";

/**
 * The paper's name, moved left and its strip of symbols cut short to leave room for a long mana
 * cost, as on Cruel Ultimatum (OTP 40). Each color's is laid over its frame; a two-color card's
 * has its second color's over it, through the same fade the app halves frames with.
 */
export const MASTHEAD = { usual: "Usual", long: "Long Mana Cost" } as const;

const settings = { masthead: MASTHEAD.long } as const;
const shared = { y: 230, color: "#ffffff", keepColors: true } as const;
const COLORS = ["w", "u", "b", "r", "g"] as const;

export const mastheads: TintedImage[] = [
  ...[...COLORS, "m" as const, "a" as const].map((color) => ({
    ...shared,
    src: art[color],
    x: 0,
    when: {
      settings,
      pinlines: { 0: color === "a" ? (["a", "c"] as const) : color },
    },
  })),
  ...COLORS.map((color) => ({
    ...shared,
    src: art[`${color}Right`],
    x: 1460,
    when: { settings, pinlines: { 1: color } },
  })),
];
