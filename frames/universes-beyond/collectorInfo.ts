import { TextBox } from "@cardanvil/frame-kit";

export const defaultCollectorInfoBounds = {
  x: 333,
  y: 4015,
  width: 2200,
  height: 200,
  fontSize: 50,
  color: "white",
  letterSpacing: 7.5,
  // `masks.border` stops short of the collector strip, so the strip only takes
  // a border color once "Color Entire Border" swaps in `masks.borderFull`.
  // These replace the helper's on-border defaults, which leave that out.
  overrides: [
    {
      when: { border: "none" },
      style: { outlineColor: "black", outlineWidth: 19 },
    },
    {
      when: { border: "light", settings: { useFullBorder: true } },
      style: { color: "black" },
    },
  ],
} as const satisfies TextBox;
