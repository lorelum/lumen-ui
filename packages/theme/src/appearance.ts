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
}
export const defaultAppearance: AppearanceSettings = {
  preset: "linen",
  mode: "light",
  color: "blue",
  radius: 16,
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
    radiusOptions.some((radius) => radius === value.radius)
  );
}
interface ColorValues {
  ink: string;
  chart: string;
  accent: string;
  accentInk: string;
  surface: string;
}
const alternateColors: Record<
  Exclude<ColorScheme, "blue">,
  { brand: string; light: ColorValues; dark: ColorValues }
> = {
  graphite: {
    brand: "#74747c",
    light: {
      ink: "#505058",
      chart: "#74747c",
      accent: "#ededf0",
      accentInk: "#505058",
      surface: "#f5f5f7",
    },
    dark: {
      ink: "#c1c1c8",
      chart: "#aaaab2",
      accent: "#343438",
      accentInk: "#cdcdd4",
      surface: "#2c2c2e",
    },
  },
};
export function appearanceStyle(settings: AppearanceSettings) {
  const geometry = {
    "--radius": `${settings.radius}px`,
    "--control-radius": settings.radius === 16 ? "999px" : `${settings.radius}px`,
  };
  // 默认品牌蓝直接继承 Linen CSS，避免在 JavaScript 中维护第二份默认色值。
  if (settings.color === "blue") return geometry;
  const color = alternateColors[settings.color];
  const values = color[settings.mode];
  return {
    ...geometry,
    "--brand": color.brand,
    "--brand-ink": values.ink,
    "--chart-1": values.chart,
    "--accent": values.accent,
    "--accent-foreground": values.accentInk,
    "--muted": values.surface,
    "--secondary": values.surface,
    "--ring": values.ink,
  };
}
export type AppearanceMessage = { type: "lumen-ui:appearance"; settings: AppearanceSettings };
export const appearanceReady = "lumen-ui:appearance-ready";
