import { contrastForeground, resolveMaterial, resolveMaterialColor } from "./resolve";
import type { MaterialInput, ThemeDefinition } from "./types";

export type ControlSurface = "solid" | "glass" | "clear" | "flat";

/** 按住和拖动时的清晰玻璃；主题预设和实例覆盖仍由公共解析器处理。 */
export const controlMotionMaterial = {
  preset: "clear",
  transmission: 100,
  blur: 0,
} satisfies MaterialInput;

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
  const tint = resolveMaterialColor(color, theme, mode);
  const edge = { edgeTint: tint, ...(isDefault ? { edgeTintStrength: 0 } : {}) };

  if (surface === "solid") {
    return {
      preset,
      ...edge,
      tint: isDefault ? "var(--surface-solid)" : tint,
      foreground: isDefault
        ? "var(--surface-solid-foreground)"
        : color === "success" || color === "warning"
          ? `var(--${color}-foreground)`
          : (emphasis?.foreground ?? contrastForeground(tint) ?? "var(--primary-foreground)"),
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
      ...edge,
      tint: fill,
      foreground,
      transmission: 0,
      blur: 0,
      highlight: 0,
      shadow: 0,
    };
  }
  if (surface === "clear") {
    return {
      preset: "clear",
      ...edge,
      tint: fill,
      foreground,
      defaults: { blur: 0, highlight: 48 },
    };
  }
  return {
    preset: "balanced",
    ...edge,
    tint: fill,
    foreground,
    defaults: { transmission: 62, blur: 0, highlight: 58 },
  };
}
