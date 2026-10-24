import { resolveMaterial } from "./resolve";
import type { MaterialInput, ThemeDefinition } from "./types";

export type ControlSurface = "solid" | "glass" | "clear" | "flat";

/** 默认表面统一读取主题；语义色与自定义颜色使用同一套染色配方。 */
export function controlMaterial(
  surface: ControlSurface,
  color = "default",
  theme: ThemeDefinition = {},
  mode: "light" | "dark" = "light",
): Exclude<MaterialInput, string> {
  const isDefault = color === "default";
  const preset = color === "danger" ? "danger" : "tinted";
  const emphasis =
    color === "primary" || color === "danger" ? resolveMaterial(preset, theme, mode) : undefined;
  const tint = isDefault
    ? "var(--surface)"
    : color === "success" || color === "warning"
      ? `var(--${color})`
      : (emphasis?.tint ?? color);

  if (surface === "solid") {
    return {
      preset,
      tint: isDefault ? "var(--surface-solid)" : tint,
      foreground: isDefault
        ? "var(--surface-solid-foreground)"
        : color === "success" || color === "warning"
          ? `var(--${color}-foreground)`
          : (emphasis?.foreground ?? "var(--primary-foreground)"),
    };
  }

  const fill =
    isDefault && surface === "glass"
      ? "var(--surface-control)"
      : `oklch(from ${tint} var(--control-${surface}-lightness) min(c, var(--control-${surface}-chroma)) h)`;
  const foreground = isDefault
    ? "var(--surface-foreground)"
    : `oklch(from ${tint} var(--control-ink-lightness) min(c, var(--control-ink-chroma)) h)`;

  if (surface === "flat") {
    return {
      preset: "balanced",
      tint: fill,
      foreground,
      transmission: 0,
      blur: 0,
      highlight: 0,
      shadow: 0,
    };
  }
  return { preset: surface === "clear" ? "clear" : "balanced", tint: fill, foreground };
}
