import type { MaterialInput } from "../../themes";

export const floatingMaterial = {
  preset: "panel",
  tint: "var(--popover)",
  foreground: "var(--popover-foreground)",
  blur: 14,
  edgeTintStrength: 0,
} satisfies MaterialInput;

export const floatingSurfaceOptions = {
  interactive: false,
  shadow: "md",
} as const;
