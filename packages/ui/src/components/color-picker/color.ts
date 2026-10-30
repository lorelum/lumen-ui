import { parseColor, type Color, type ColorFormat } from "@react-stately/color";
import type { ColorPickerFormat } from "./context";

export function opaqueColor(color: Color, alpha: boolean): Color {
  return alpha ? color : color.withChannelValue("alpha", 1);
}

export function outputFormat(format: ColorPickerFormat, alpha: boolean): ColorFormat {
  if (!alpha) return format;
  return format === "hex" ? "hexa" : format === "rgb" ? "rgba" : "hsla";
}

export type ColorInteraction = { color: Color; value: string };

/** Keep native channels when a controlled string echoes the emitted color. */
export function controlledColor(
  value: string | undefined,
  interaction: ColorInteraction | null,
  alpha: boolean,
): Color | undefined {
  if (value === undefined) return undefined;
  const external = opaqueColor(parseColor(value), alpha);
  const echoed = interaction ? opaqueColor(parseColor(interaction.value), alpha) : null;
  return echoed?.toString("rgba") === external.toString("rgba") ? interaction?.color : external;
}

export const checkerboard = {
  backgroundImage:
    "conic-gradient(var(--muted) 25%, var(--background) 0 50%, var(--muted) 0 75%, var(--background) 0)",
  backgroundSize: "10px 10px",
};
