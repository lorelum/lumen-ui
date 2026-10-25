import type { MaterialColor, MaterialInput } from "../../themes";

export const dialogSizes = {
  sm: "max-w-sm",
  default: "max-w-md",
  lg: "max-w-2xl",
} as const;
export type DialogSize = keyof typeof dialogSizes;
export type DialogScrollBehavior = "inside" | "outside";

export function dialogMaterial(color: MaterialColor): MaterialInput {
  return color === "default"
    ? {
        preset: "panel",
        tint: "var(--popover)",
        edgeTintStrength: 0,
        foreground: "var(--popover-foreground)",
      }
    : "panel";
}
