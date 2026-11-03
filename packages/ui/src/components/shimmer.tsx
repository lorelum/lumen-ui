import type { ComponentProps, CSSProperties } from "react";
import { cn } from "cn";
import { resolveMaterialColor, useLumenTheme, type MaterialColor } from "../themes";
import styles from "./shimmer/shimmer.module.css";

export type ShimmerProps = Omit<ComponentProps<"span">, "children" | "color"> & {
  children: string;
  active?: boolean;
  speed?: number;
  color?: MaterialColor;
};

export function Shimmer({
  children,
  active = true,
  speed = 1,
  color = "default",
  className,
  style,
  ...props
}: ShimmerProps) {
  const { theme, mode } = useLumenTheme();
  const shimmerStyle = {
    "--lumen-shimmer-speed": Number.isFinite(speed) && speed > 0 ? speed : 1,
    color: color === "default" ? "inherit" : resolveMaterialColor(color, theme, mode),
    ...style,
  } as CSSProperties;

  return (
    <span
      {...props}
      data-slot="shimmer"
      data-active={active ? "" : undefined}
      className={cn(styles.root, className)}
      style={shimmerStyle}
    >
      {children}
    </span>
  );
}
