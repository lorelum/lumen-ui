import type { MaterialInput } from "../../themes";

export const floatingMaterial = {
  preset: "panel",
  tint: "var(--popover)",
  foreground: "var(--popover-foreground)",
  edgeTintStrength: 0,
} satisfies MaterialInput;

export const floatingSurfaceOptions = {
  interactive: false,
  surface: "control",
  shadow: "md",
} as const;
