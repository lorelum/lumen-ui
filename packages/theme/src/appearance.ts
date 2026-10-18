export const colorSchemes = [
  { id: "jade", name: "品牌绿", color: "#35b88f" },
  { id: "forest", name: "森林绿", color: "#5b8e6b" },
  { id: "graphite", name: "中性灰", color: "#707b74" },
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
  color: "jade",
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
  Exclude<ColorScheme, "jade">,
  { brand: string; light: ColorValues; dark: ColorValues }
> = {
  forest: {
    brand: "#5b8e6b",
    light: {
      ink: "#41694d",
      chart: "#5b8e6b",
      accent: "#eaf0e9",
      accentInk: "#41694d",
      surface: "#f5f7f3",
    },
    dark: {
      ink: "#accab0",
      chart: "#99bc9a",
      accent: "#313c2f",
      accentInk: "#c2d7bc",
      surface: "#292d26",
    },
  },
  graphite: {
    brand: "#707b74",
    light: {
      ink: "#505b54",
      chart: "#707b74",
      accent: "#ecefed",
      accentInk: "#505b54",
      surface: "#f5f6f5",
    },
    dark: {
      ink: "#bac4bd",
      chart: "#a0aaa3",
      accent: "#343a36",
      accentInk: "#c8d0ca",
      surface: "#2a2d2a",
    },
  },
};
export function appearanceStyle(settings: AppearanceSettings) {
  const geometry = {
    "--radius": `${settings.radius}px`,
    "--control-radius": settings.radius === 16 ? "999px" : `${settings.radius}px`,
  };
  // 默认品牌绿直接继承 Linen CSS，避免在 JavaScript 中维护第二份默认色值。
  if (settings.color === "jade") return geometry;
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
export type AppearanceMessage = { type: "lum-ui:appearance"; settings: AppearanceSettings };
export const appearanceReady = "lum-ui:appearance-ready";
