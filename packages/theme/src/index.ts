export const themePresets = [
  { id: "linen", name: "Linen", description: "黑白画布、灰绿分区与克制的品牌绿强调" },
] as const;

export type ThemePreset = (typeof themePresets)[number]["id"];
export const defaultThemePreset: ThemePreset = "linen";
