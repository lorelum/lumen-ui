"use client";

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useMaterial, type MaterialInput } from "../themes";

function Separator({
  className,
  material,
  style,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props & { material?: MaterialInput }) {
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useMaterial(material);
  const separatorClasses =
    "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch";
  const mergedClassName =
    typeof className === "function"
      ? (state: SeparatorPrimitive.State) =>
          cn(materialClassName, separatorClasses, className(state))
      : cn(materialClassName, separatorClasses, className);
  const mergedStyle =
    typeof style === "function"
      ? (state: SeparatorPrimitive.State) => ({ ...materialStyle, ...style(state) })
      : { ...materialStyle, ...style };
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={mergedClassName}
      style={mergedStyle}
      {...mergeProps<"div">(surfaceProps, props)}
    />
  );
}

export { Separator };
