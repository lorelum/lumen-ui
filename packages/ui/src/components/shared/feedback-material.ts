import {
  controlMaterial,
  resolveMaterialColor,
  type MaterialColor,
  type MaterialInput,
  type ThemeDefinition,
} from "../../themes";

export type FeedbackVariant = "panel" | "soft" | "glass" | "solid";

export function feedbackMaterial(
  variant: FeedbackVariant,
  color: MaterialColor,
  theme: ThemeDefinition,
  mode: "light" | "dark",
): MaterialInput {
  if (variant === "panel")
    return {
      preset: "panel",
      tint: "var(--card)",
      foreground: "var(--card-foreground)",
      edgeTintStrength: 0,
    };
  if (variant === "solid") return controlMaterial("solid", color, theme, mode);
  if (variant === "glass") return controlMaterial("glass", color, theme, mode);
  const accent = resolveMaterialColor(color, theme, mode);
  return {
    preset: "panel",
    tint:
      color === "default" ? "var(--popover)" : `color-mix(in oklab, ${accent} 18%, var(--popover))`,
    foreground: "var(--popover-foreground)",
    edgeTint: accent,
    edgeTintStrength: color === "default" ? 0 : 28,
  };
}
