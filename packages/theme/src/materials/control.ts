import type { MaterialInput } from "./types";

export type ControlSurface = "glass" | "clear" | "flat";

/** 控件共享表面配方；组件可独立选择语义染色与文字颜色。 */
export function controlMaterial(
  surface: ControlSurface,
  tint: string,
  foreground = `oklch(from ${tint} var(--control-ink-lightness) min(c, var(--control-ink-chroma)) h)`,
): Exclude<MaterialInput, string> {
  const color = `oklch(from ${tint} var(--control-${surface}-lightness) min(c, var(--control-${surface}-chroma)) h)`;
  if (surface === "flat") {
    return {
      preset: "balanced",
      tint: color,
      foreground,
      transmission: 0,
      blur: 0,
      highlight: 0,
      shadow: 0,
    };
  }
  return { preset: surface === "clear" ? "clear" : "balanced", tint: color, foreground };
}
