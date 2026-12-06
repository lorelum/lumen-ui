import type { CSSProperties } from "react";
import { flatMaterialPreset, lumenPresets } from "./presets";
import type {
  MaterialColor,
  MaterialInput,
  MaterialMode,
  MaterialParameters,
  ThemeDefinition,
} from "./types";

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

export function applyMaterialMode(
  parameters: MaterialParameters,
  materialMode: MaterialMode = "optical",
): MaterialParameters {
  if (materialMode === "optical") return parameters;
  if (materialMode === "reduced") {
    const transmission =
      parameters.transmission === 100 || parameters.transmission >= 85
        ? parameters.transmission
        : Math.min(parameters.transmission, 10);
    return {
      ...parameters,
      blur: 0,
      transmission,
    };
  }
  return {
    ...parameters,
    blur: 0,
    transmission: parameters.transmission === 100 ? 100 : 0,
    highlight: 0,
    edgeSoftness: 0,
    shadow: 0,
  };
}

export function resolveMaterial(
  input: MaterialInput,
  theme: ThemeDefinition = {},
  mode: "light" | "dark" = "light",
  color?: MaterialColor,
  colorTone: "default" | "subtle" = "default",
  materialMode: MaterialMode = "optical",
): MaterialParameters {
  const name = typeof input === "string" ? input : input.preset;
  const definition = theme.materials?.[name];
  const baseName = definition?.extends ?? name;
  const base =
    baseName === "flat"
      ? flatMaterialPreset
      : lumenPresets.find((preset) => preset.id === baseName);
  if (!base)
    throw new Error(
      `Unknown material preset "${name}". Register custom presets via defineTheme().`,
    );
  const { extends: _base, light, dark, ...shared } = definition ?? {};
  const {
    preset: _preset,
    defaults,
    ...overrides
  } = typeof input === "string" ? { preset: input, defaults: undefined } : input;
  const parameters = {
    ...base.parameters,
    ...(mode === "dark" ? base.dark : {}),
    ...defaults,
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
  return applyMaterialMode(
    {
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
    },
    materialMode,
  );
}

function hslToRgb(hue: number, saturation: number, lightness: number): [number, number, number] {
  const h = ((hue % 360) + 360) % 360;
  const s = Math.max(0, Math.min(1, saturation));
  const l = Math.max(0, Math.min(1, lightness));
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const x = chroma * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - chroma / 2;
  const [r, g, b] =
    h < 60
      ? [chroma, x, 0]
      : h < 120
        ? [x, chroma, 0]
        : h < 180
          ? [0, chroma, x]
          : h < 240
            ? [0, x, chroma]
            : h < 300
              ? [x, 0, chroma]
              : [chroma, 0, x];
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

function srgbToLinear(channel: number) {
  const normalized = Math.max(0, Math.min(255, channel)) / 255;
  return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
}

function rgbLuminance(r: number, g: number, b: number) {
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function parseColorLuminance(value: string): number | undefined {
  const color = value.trim().toLowerCase();
  if (color === "white") return 1;
  if (color === "black") return 0;
  if (color.startsWith("#")) {
    const hex = color.slice(1);
    if (/^[0-9a-f]{3,4}$/.test(hex)) {
      if (hex.length === 4 && Number.parseInt(hex[3]! + hex[3]!, 16) === 0) return undefined;
      const r = Number.parseInt(hex[0]! + hex[0]!, 16);
      const g = Number.parseInt(hex[1]! + hex[1]!, 16);
      const b = Number.parseInt(hex[2]! + hex[2]!, 16);
      return rgbLuminance(r, g, b);
    }
    if (/^[0-9a-f]{6}(?:[0-9a-f]{2})?$/.test(hex)) {
      if (hex.length === 8 && Number.parseInt(hex.slice(6, 8), 16) === 0) return undefined;
      const r = Number.parseInt(hex.slice(0, 2), 16);
      const g = Number.parseInt(hex.slice(2, 4), 16);
      const b = Number.parseInt(hex.slice(4, 6), 16);
      return rgbLuminance(r, g, b);
    }
    return undefined;
  }
  const rgbMatch = /^rgba?\(\s*([\d.]+%?)[,\s]+([\d.]+%?)[,\s]+([\d.]+%?)/.exec(color);
  if (rgbMatch) {
    const channel = (raw: string) =>
      raw.endsWith("%") ? (Number.parseFloat(raw) / 100) * 255 : Number.parseFloat(raw);
    const r = channel(rgbMatch[1]!);
    const g = channel(rgbMatch[2]!);
    const b = channel(rgbMatch[3]!);
    return Number.isFinite(r + g + b) ? rgbLuminance(r, g, b) : undefined;
  }
  const hslMatch = /^hsla?\(\s*(-?[\d.]+)(?:deg)?[,\s]+([\d.]+)%[,\s]+([\d.]+)%/.exec(color);
  if (hslMatch) {
    const [r, g, b] = hslToRgb(
      Number.parseFloat(hslMatch[1]!),
      Number.parseFloat(hslMatch[2]!) / 100,
      Number.parseFloat(hslMatch[3]!) / 100,
    );
    return rgbLuminance(r, g, b);
  }
  const oklchMatch = /^oklch\(\s*([\d.]+%?)/.exec(color);
  if (oklchMatch) {
    const raw = oklchMatch[1]!;
    const lightness = raw.endsWith("%") ? Number.parseFloat(raw) / 100 : Number.parseFloat(raw);
    return Number.isFinite(lightness) ? Math.max(0, Math.min(1, lightness)) ** 3 : undefined;
  }
  return undefined;
}

/** 为字面量实心底色选择高对比度文字色；CSS 变量交由调用方回退主题语义色。 */
export function contrastForeground(color: string): string | undefined {
  const luminance = parseColorLuminance(color);
  if (luminance === undefined) return undefined;
  return luminance < 0.34 ? "#ffffff" : "#111113";
}

export function materialStyle(parameters: MaterialParameters): CSSProperties {
  const luminance = parseColorLuminance(parameters.tint) ?? 1;
  return {
    "--lumen-ink":
      parameters.foreground ??
      (parameters.transmission < 80 && luminance < 0.34 ? "#ffffff" : "#192c37"),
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
