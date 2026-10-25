import {
  controlMaterial,
  type ControlSurface,
  type MaterialInput,
  type ThemeDefinition,
  type UseMaterialOptions,
} from "../../themes";

export const tabsRadii = {
  none: "0px",
  sm: "max(0px, calc(var(--radius) - 4px))",
  md: "max(0px, calc(var(--radius) - 2px))",
  lg: "var(--radius)",
  full: "9999px",
} as const;
export type TabsRadius = keyof typeof tabsRadii;

type SurfacePreset = {
  variant?: ControlSurface | "none";
  material?: MaterialInput;
  shadow: NonNullable<UseMaterialOptions["shadow"]>;
};
export type TabsIndicatorShape = "pill" | "line";
export type TabsTrackVariant = ControlSurface | "none";
export type TabsPreset = {
  shape: TabsIndicatorShape;
  track: SurfacePreset;
  indicator: SurfacePreset;
  motion: SurfacePreset;
};
const transparentMotion: SurfacePreset = {
  material: { preset: "clear", transmission: 100, blur: 0 },
  shadow: "sm",
};
export const tabsPresets = {
  default: {
    shape: "pill",
    track: { material: "clear", shadow: "sm" },
    indicator: { variant: "glass", shadow: "sm" },
    motion: transparentMotion,
  },
  flat: {
    shape: "pill",
    track: { material: "clear", shadow: "sm" },
    indicator: { variant: "flat", shadow: "none" },
    motion: transparentMotion,
  },
  line: {
    shape: "line",
    track: { material: "clear", shadow: "sm" },
    indicator: { variant: "glass", shadow: "sm" },
    motion: transparentMotion,
  },
} satisfies Record<string, TabsPreset>;

/** 只覆盖指定表面；显式材质优先于子样式，其余沿用预设。 */
export function resolveTabsSurface(
  preset: SurfacePreset,
  override: { variant?: TabsTrackVariant; material?: MaterialInput; color: string },
  theme: ThemeDefinition,
  mode: "light" | "dark",
) {
  const variant = override.variant ?? preset.variant;
  const usesVariant = !override.material && (override.variant !== undefined || !preset.material);
  const material =
    override.material ??
    (usesVariant
      ? variant && variant !== "none"
        ? controlMaterial(variant, override.color, theme, mode)
        : undefined
      : preset.material);

  return {
    material,
    shadow:
      !override.material && override.variant !== undefined
        ? variant === "flat" || variant === "none"
          ? "none"
          : "sm"
        : preset.shadow,
    surface: usesVariant && variant !== "none" ? "control" : undefined,
  } satisfies {
    material?: MaterialInput;
    shadow: UseMaterialOptions["shadow"];
    surface: UseMaterialOptions["surface"];
  };
}
