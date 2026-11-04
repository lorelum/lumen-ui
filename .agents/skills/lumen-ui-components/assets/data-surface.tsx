import { useSurfaceMaterial } from "./shared/use-surface-material";
import type { ComponentProps } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { type MaterialColor, type MaterialInput } from "../themes";

export type DataSurfaceProps = Omit<ComponentProps<"div">, "color"> & {
  variant?: "default" | "plain";
  color?: MaterialColor;
  material?: MaterialInput;
};
const neutralPanel = {
  preset: "panel",
  tint: "var(--card)",
  foreground: "var(--card-foreground)",
  edgeTintStrength: 0,
} satisfies MaterialInput;

// 展示中性默认、淡染色与用户覆盖的优先级；实际数据组件优先复用现有 Card/Table。
export function DataSurface({
  variant = "default",
  color = "default",
  material,
  className,
  style,
  ...props
}: DataSurfaceProps) {
  const selectedMaterial =
    material ?? (variant === "plain" ? undefined : color === "default" ? neutralPanel : "panel");
  const {
    className: materialClass,
    style: materialStyle,
    ...surface
  } = useSurfaceMaterial(selectedMaterial, {
    color,
    colorTone: "subtle",
    shadow: selectedMaterial ? "sm" : "none",
    interactive: false,
  });
  return (
    <div
      {...mergeProps<"div">(surface, props)}
      data-slot="data-surface"
      className={cn(materialClass, "min-w-0", selectedMaterial && "rounded-xl", className)}
      style={{ ...materialStyle, ...style }}
    />
  );
}
