import { useSurfaceMaterial } from "./shared/use-surface-material";
import { Button as Primitive } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { ReactElement } from "react";
import { cn } from "cn";
import { controlMaterial, useLumenTheme, type MaterialColor, type MaterialInput } from "../themes";

// 接线范例：不是要新增第二个 Button。复制所需模式后使用目标组件自己的语义与尺寸。
export type ControlSurfaceProps = Omit<Primitive.Props, "color"> & {
  variant?: "glass" | "flat";
  color?: MaterialColor;
  material?: MaterialInput;
};
type PrimitiveRender = Exclude<NonNullable<Primitive.Props["render"]>, ReactElement>;
function ControlSurfaceView({
  nativeProps,
  state,
  render,
  variant,
  color,
  material,
}: {
  nativeProps: Parameters<PrimitiveRender>[0];
  state: Primitive.State;
  render: Primitive.Props["render"];
  variant: "glass" | "flat";
  color: MaterialColor;
  material?: MaterialInput;
}) {
  const { theme, mode } = useLumenTheme();
  const { className, style, ref, ...props } = nativeProps;
  const {
    className: materialClass,
    style: materialStyle,
    ...surface
  } = useSurfaceMaterial(material ?? controlMaterial(variant, color, theme, mode), {
    color: material ? color : undefined,
    shadow: variant === "flat" ? "none" : "sm",
    interactive: !state.disabled,
  });
  return useRender({
    defaultTagName: "button",
    render,
    ref,
    state: { ...state },
    props: {
      ...mergeProps<"button">(surface, props),
      "data-slot": "control-surface",
      "data-variant": variant,
      className: cn(
        materialClass,
        "inline-flex h-10 items-center justify-center rounded-control px-4 outline-none focus-visible:ring-2 focus-visible:ring-ring data-disabled:opacity-50",
        className,
      ),
      style: { ...materialStyle, ...style },
    },
  });
}
export function ControlSurface({
  variant = "glass",
  color = "default",
  material,
  render,
  ...props
}: ControlSurfaceProps) {
  return (
    <Primitive
      {...props}
      render={(nativeProps, state) => (
        <ControlSurfaceView
          nativeProps={nativeProps}
          state={state}
          render={render}
          variant={variant}
          color={color}
          material={material}
        />
      )}
    />
  );
}
