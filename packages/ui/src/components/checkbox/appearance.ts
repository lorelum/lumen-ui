import { controlMaterial, type MaterialColor, type ThemeDefinition } from "../../themes";

export type CheckboxVariant = "solid" | "glass" | "flat";

export function checkboxMaterial(
  variant: CheckboxVariant,
  color: MaterialColor,
  theme: ThemeDefinition,
  mode: "light" | "dark",
) {
  const material = controlMaterial(variant, color, theme, mode);
  return variant === "solid" && (color === "primary" || color === "success")
    ? { ...material, foreground: "var(--control-checked-foreground)" }
    : material;
}
