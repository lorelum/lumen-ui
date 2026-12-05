import type { CSSProperties } from "react";
import { lumenPresets } from "./presets";
import type { MaterialColor, MaterialInput, MaterialParameters, ThemeDefinition } from "./types";

/** 语义色与 CSS 颜色共用入口；品牌与危险色尊重主题材质覆盖。 */
export function resolveMaterialColor(
  color: MaterialColor,
  theme: ThemeDefinition = {},
  mode: "light" | "dark" = "light",
): string {
  if (color === "default") return "var(--surface)";
  if (color === "primary" || color === "danger")
    return resolveMaterial(color === "primary" ? "tinted" : "danger", theme, mode).tint;
  if (color === "success" || color === "warning") return `var(--${color})`;
  return color;
}

export function resolveMaterial(
  input: MaterialInput,
  theme: ThemeDefinition = {},
  mode: "light" | "dark" = "light",
  color?: MaterialColor,
  colorTone: "default" | "subtle" = "default",
): MaterialParameters {
  const name = typeof input === "string" ? input : input.preset;
  const definition = theme.materials?.[name];
  const base = lumenPresets.find((preset) => preset.id === (definition?.extends ?? name));
  if (!base)
    throw new Error(
      `Unknown material preset "${name}". Register custom presets via defineTheme().`,
    );
  const { extends: _base, light, dark, ...shared } = definition ?? {};
  const { preset: _preset, ...overrides } = typeof input === "string" ? { preset: input } : input;
  const parameters = {
    ...base.parameters,
    ...(mode === "dark" ? base.dark : {}),
    ...shared,
    ...(mode === "dark" ? dark : light),
    ...overrides,
  };
  const colored = color !== undefined && color !== "default";
  const colorTint = colored ? resolveMaterialColor(color, theme, mode) : parameters.tint;
  const tint =
    overrides.tint ??
    (colored && colorTone === "subtle"
      ? `oklch(from ${colorTint} var(--surface-tint-lightness) min(c, var(--surface-tint-chroma)) h)`
      : colorTint);
  return {
    ...parameters,
    tint,
    edgeTint: parameters.edgeTint ?? tint,
    edgeTintStrength:
      parameters.edgeTintStrength ??
      (colored ||
      overrides.tint !== undefined ||
      shared.tint !== undefined ||
      (mode === "dark" ? dark : light)?.tint !== undefined ||
      parameters.edgeTint !== undefined
        ? 24
        : 0),
  };
}

export function materialStyle(parameters: MaterialParameters): CSSProperties {
  const rgb = parameters.tint
    .slice(1)
    .match(/.{2}/g)
    ?.map((channel) => Number.parseInt(channel, 16));
  const brightness =
    rgb?.length === 3 ? (rgb[0]! * 299 + rgb[1]! * 587 + rgb[2]! * 114) / 1000 : 255;
  return {
    "--lumen-ink":
      parameters.foreground ??
      (parameters.transmission < 80 && brightness < 155 ? "#ffffff" : "#192c37"),
    "--lumen-tint": parameters.tint,
    "--lumen-edge-tint": parameters.edgeTint ?? parameters.tint,
    "--lumen-edge-tint-strength": `${parameters.edgeTintStrength ?? 0}%`,
    "--lumen-fill": (100 - parameters.transmission) / 100,
    "--lumen-blur": `${parameters.blur}px`,
    "--lumen-backdrop-filter":
      parameters.blur > 0 ? "blur(var(--lumen-blur)) saturate(1.08)" : "none",
    "--lumen-surface-shade": parameters.transmission === 100 ? 0 : undefined,
    "--lumen-highlight": parameters.highlight / 100,
    "--lumen-edge-softness": `${parameters.edgeSoftness}px`,
    "--lumen-edge-definition": 1 / (1 + parameters.edgeSoftness * 0.16),
    "--lumen-shadow": parameters.shadow / 100,
  } as CSSProperties;
}
