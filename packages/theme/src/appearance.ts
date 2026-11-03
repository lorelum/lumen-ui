export const colorSchemes = [
  { id: "blue", name: "品牌蓝", color: "#007AFF" },
  { id: "graphite", name: "中性灰", color: "#74747c" },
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
/** 为加入 pointer 前保存的偏好补上默认值。 */
export function restoreAppearance(value: unknown): AppearanceSettings {
  const candidate =
    value && typeof value === "object" && !("pointer" in value)
      ? { ...value, pointer: defaultAppearance.pointer }
      : value;
  return isAppearanceSettings(candidate) ? candidate : defaultAppearance;
}
export function appearanceStyle(settings: AppearanceSettings) {
  const geometry = {
    "--radius": `${settings.radius}px`,
    "--control-radius": settings.radius === 16 ? "999px" : `${settings.radius}px`,
  };
  // 默认方案继承主题来源，备用方案只替换种子色，所有派生规则由 CSS 统一管理。
  if (settings.color === "blue") return geometry;
  return {
    ...geometry,
    "--brand": colorSchemes.find((color) => color.id === settings.color)!.color,
  };
}
export type AppearanceMessage = { type: "lumen-ui:appearance"; settings: AppearanceSettings };
export const appearanceReady = "lumen-ui:appearance-ready";
