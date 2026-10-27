import {
  controlMaterial,
  resolveMaterial,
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
  const { tint, edgeTint, edgeTintStrength } = resolveMaterial(
    "panel",
    theme,
    mode,
    color,
    "subtle",
  );
  return {
    preset: "panel",
    tint: color === "default" ? "var(--popover)" : tint,
    foreground: "var(--popover-foreground)",
    edgeTint,
    edgeTintStrength: color === "default" ? 0 : edgeTintStrength,
  };
}
