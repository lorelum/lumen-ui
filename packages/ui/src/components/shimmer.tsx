import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cn } from "cn";
import { resolveMaterialColor, useLumenTheme, type MaterialColor } from "../themes";
import styles from "./shimmer/shimmer.module.css";

export type ShimmerProps = Omit<ComponentProps<"span">, "children" | "color"> & {
  children: ReactNode;
  active?: boolean;
  paused?: boolean;
  speed?: number;
  direction?: "left" | "right";
  color?: MaterialColor;
};

export function Shimmer({
  children,
  active = true,
  paused = false,
  speed = 1,
  direction = "right",
  color = "default",
  className,
  style,
  ...props
}: ShimmerProps) {
  const { theme, mode } = useLumenTheme();
  const ink = color === "default" ? undefined : resolveMaterialColor(color, theme, mode);
  const shimmerStyle = {
    "--lumen-shimmer-speed": Number.isFinite(speed) && speed > 0 ? speed : 1,
    "--lumen-shimmer-base": ink ?? "var(--muted-foreground)",
    "--lumen-shimmer-highlight": ink
      ? `oklch(from ${ink} var(--control-ink-lightness) min(c, var(--control-ink-chroma)) h)`
      : "var(--lumen-ink, var(--foreground))",
    color: ink ?? "inherit",
    ...style,
  } as CSSProperties;

  return (
    <span
      {...props}
      data-slot="shimmer"
      data-active={active ? "" : undefined}
      data-paused={paused ? "" : undefined}
      data-direction={direction}
      className={cn("inline-block w-fit min-w-0 max-w-full align-baseline", styles.root, className)}
      style={shimmerStyle}
    >
      {children}
    </span>
  );
}
