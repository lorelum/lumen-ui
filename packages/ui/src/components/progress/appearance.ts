import type { CSSProperties } from "react";

export const progressSizes = {
  sm: "h-1",
  default: "h-1.5",
  lg: "h-2.5",
} as const;
export type ProgressSize = keyof typeof progressSizes;

export const progressSurfaceOptions = {
  interactive: false,
  shadow: "none",
} as const;

export function progressMotionStyle(speed: number): CSSProperties {
  return {
    "--lumen-progress-speed": Number.isFinite(speed) && speed > 0 ? speed : 1,
  } as CSSProperties;
}
