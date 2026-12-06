export const themePresets = [
  { id: "linen", name: "Linen", description: "中性画布、玻璃材质与明亮强调色" },
] as const;

export type ThemePreset = (typeof themePresets)[number]["id"];
export const defaultThemePreset: ThemePreset = "linen";
export {
  colorSchemes,
  radiusOptions,
  materialModeOptions,
  defaultAppearance,
  isAppearanceSettings,
  restoreAppearance,
  appearancePrimaryColor,
  appearanceTheme,
  appearanceStyle,
  appearanceReady,
} from "./appearance";
export type {
  AppearanceSettings,
  AppearanceMode,
  ColorScheme,
  AppearanceMessage,
} from "./appearance";

export { defineTheme } from "./materials/types";
export type {
  MaterialParameters,
  MaterialColor,
  MaterialDefinition,
  MaterialInput,
  MaterialMode,
  MaterialName,
  MaterialRegistry,
  BuiltinMaterialName,
  ThemeDefinition,
  ThemeVariables,
} from "./materials/types";
export {
  lumenPresets,
  flatMaterialPreset,
  getLumenPreset,
  defaultLumenPreset,
} from "./materials/presets";
export type { LumenPresetId } from "./materials/presets";
export {
  applyMaterialMode,
  contrastForeground,
  materialStyle,
  resolveMaterial,
  resolveMaterialColor,
} from "./materials/resolve";

export { controlMaterial, controlMotionMaterial } from "./materials/control";
export type { ControlSurface } from "./materials/control";
