export const colorSchemes = [
  { id: "blue", name: "天青蓝", color: "#2296f8" },
  { id: "obsidian", name: "曜石黑", color: "#18181b" },
] as const;
export const radiusOptions = [8, 16, 24] as const;
export type ColorScheme = (typeof colorSchemes)[number]["id"];
export type AppearanceMode = "light" | "dark";
export interface AppearanceSettings {
  preset: "linen";
  mode: AppearanceMode;
  color: ColorScheme;
  radius: (typeof radiusOptions)[number];
  pointer: boolean;
}
export const defaultAppearance: AppearanceSettings = {
  preset: "linen",
  mode: "light",
  color: "blue",
  radius: 16,
  pointer: true,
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
    typeof value.pointer === "boolean"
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
  };
  return isAppearanceSettings(candidate) ? candidate : defaultAppearance;
}
export function appearanceStyle(settings: AppearanceSettings): Record<`--${string}`, string> {
  const geometry = {
    "--radius": `${settings.radius}px`,
    "--control-radius": settings.radius === 16 ? "999px" : `${settings.radius}px`,
  };
  // 默认钴蓝直接继承 Linen CSS，暗色与亮色由样式表统一管理。
  if (settings.color === "blue") return geometry;
  if (settings.mode === "dark") {
    return {
      ...geometry,
      "--brand": "#f4f4f5",
      "--brand-ink": "#e4e4e7",
      "--primary-foreground": "#111113",
      "--control-checked-foreground": "#111113",
    };
  }
  return {
    ...geometry,
    "--brand": "#18181b",
    "--brand-ink": "#18181b",
    "--primary-foreground": "#fafafa",
    "--control-checked-foreground": "#fafafa",
  };
}
export type AppearanceMessage = { type: "lumen-ui:appearance"; settings: AppearanceSettings };
export const appearanceReady = "lumen-ui:appearance-ready";
