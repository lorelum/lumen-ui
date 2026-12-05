import type { ComponentProps, CSSProperties } from "react";
import { cn } from "cn";
import { progressMotionStyle } from "./progress/appearance";
import { resolveMaterialColor, useLumenTheme, type MaterialColor } from "../themes";

export type SpinnerSize = "sm" | "default" | "lg";
export type SpinnerProps = Omit<ComponentProps<"span">, "children" | "color"> & {
  size?: SpinnerSize;
  color?: MaterialColor;
  label?: string | null;
  speed?: number;
};

const sizes = { sm: "size-4", default: "size-5", lg: "size-8" };

export function Spinner({
  size = "default",
  color = "default",
  label = "加载中",
  speed = 1,
  className,
  style,
  ...props
}: SpinnerProps) {
  const { theme, mode } = useLumenTheme();
  const spinnerStyle = {
    ...progressMotionStyle(speed),
    color: color === "default" ? "currentColor" : resolveMaterialColor(color, theme, mode),
    ...style,
  } as CSSProperties;
  return (
    <span
      data-slot="spinner"
      data-size={size}
      role={label ? "status" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={cn("inline-flex shrink-0 align-middle", sizes[size], className)}
      style={spinnerStyle}
      {...props}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="size-full"
        data-slot="spinner-ring"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="2.5"
        />
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="34 66"
          transform="rotate(-90 12 12)"
        />
      </svg>
    </span>
  );
}
