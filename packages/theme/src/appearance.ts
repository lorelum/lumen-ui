import type { MaterialMode, ThemeDefinition, ThemeVariables } from "./materials/types";

export const colorSchemes = [
  { id: "blue", name: "天青蓝", color: "#2296f8" },
  { id: "obsidian", name: "曜石黑", color: "#18181b" },
] as const;
export const radiusOptions = [8, 16, 24] as const;
export const materialModeOptions = [
  "optical",
  "reduced",
  "flat",
] as const satisfies readonly MaterialMode[];
export type ColorScheme = (typeof colorSchemes)[number]["id"];
export type AppearanceMode = "light" | "dark";
export interface AppearanceSettings {
  preset: "linen";
  mode: AppearanceMode;
  color: ColorScheme;
  radius: (typeof radiusOptions)[number];
  pointer: boolean;
  materialMode: MaterialMode;
}
export const defaultAppearance: AppearanceSettings = {
  preset: "linen",
  mode: "light",
  color: "blue",
  radius: 16,
  pointer: true,
  materialMode: "optical",
};
export function isAppearanceSettings(value: unknown): value is AppearanceSettings {
  if (!value || typeof value !== "object") return false;
  return (
    "preset" in value &&
    value.preset === "linen" &&
    "mode" in value &&
    (value.mode === "light" || value.mode === "dark") &&
    "color" in value &&
    colorSchemes.some((item) => item.id === value.color) &&
    "radius" in value &&
    radiusOptions.some((radius) => radius === value.radius) &&
    "pointer" in value &&
    typeof value.pointer === "boolean" &&
    "materialMode" in value &&
    materialModeOptions.some((mode) => mode === value.materialMode)
  );
}
/** 为历史保存的偏好补齐默认值并平滑迁移旧色板标识。 */
export function restoreAppearance(value: unknown): AppearanceSettings {
  if (!value || typeof value !== "object") return defaultAppearance;
  const record = value as Record<string, unknown>;
  const candidate = {
    ...record,
    color: record.color === "graphite" ? "obsidian" : record.color,
    pointer: "pointer" in record ? record.pointer : defaultAppearance.pointer,
    materialMode: "materialMode" in record ? record.materialMode : defaultAppearance.materialMode,
  };
  return isAppearanceSettings(candidate) ? candidate : defaultAppearance;
}

const schemeVariables: Record<ColorScheme, Record<AppearanceMode, ThemeVariables>> = {
  blue: {
    light: {
      "--brand": "#2296f8",
      "--brand-ink": "var(--brand-700)",
      "--primary-foreground": "#ffffff",
      "--control-checked-foreground": "var(--neutral-50)",
    },
    dark: {
      "--brand": "#52b2ff",
      "--brand-ink": "var(--brand-300)",
      "--primary-foreground": "#091524",
      "--control-checked-foreground": "#091524",
    },
  },
  obsidian: {
    light: {
      "--brand": "#18181b",
      "--brand-ink": "#18181b",
      "--primary-foreground": "#fafafa",
      "--control-checked-foreground": "#fafafa",
    },
    dark: {
      "--brand": "#f4f4f5",
      "--brand-ink": "#e4e4e7",
      "--primary-foreground": "#111113",
      "--control-checked-foreground": "#111113",
    },
  },
};

export function appearancePrimaryColor(color: ColorScheme, mode: AppearanceMode): string {
  if (color === "obsidian") return mode === "dark" ? "#f4f4f5" : "#18181b";
  return mode === "dark" ? "#52b2ff" : "#2296f8";
}

export function appearanceTheme(settings: AppearanceSettings): ThemeDefinition {
  const geometry: ThemeVariables = {
    "--radius": `${settings.radius}px`,
    "--control-radius": settings.radius === 16 ? "999px" : `${settings.radius}px`,
  };
  const palette = schemeVariables[settings.color];
  return {
    variables: {
      default: geometry,
      light: palette.light,
      dark: palette.dark,
    },
  };
}

export function appearanceStyle(settings: AppearanceSettings): Record<`--${string}`, string> {
  const geometry = {
    "--radius": `${settings.radius}px`,
    "--control-radius": settings.radius === 16 ? "999px" : `${settings.radius}px`,
  };
  // 默认天青蓝直接继承 Linen CSS，暗色与亮色由样式表统一管理。
  if (settings.color === "blue") return geometry;
  return {
    ...geometry,
    ...(schemeVariables.obsidian[settings.mode] as Record<`--${string}`, string>),
  };
}
export type AppearanceMessage = { type: "lumen-ui:appearance"; settings: AppearanceSettings };
export const appearanceReady = "lumen-ui:appearance-ready";
