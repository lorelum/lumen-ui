"use client";

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cn } from "cn";
import { useMaterial, type MaterialInput } from "../themes";

function Separator({
  className,
  material,
  style,
  orientation = "horizontal",
  ...props
}: SeparatorPrimitive.Props & { material?: MaterialInput }) {
  const surface = useMaterial(material);
  const separatorClasses =
    "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch";
  const mergedClassName =
    typeof className === "function"
      ? (state: SeparatorPrimitive.State) =>
          cn(surface.className, separatorClasses, className(state))
      : cn(surface.className, separatorClasses, className);
  const mergedStyle =
    typeof style === "function"
      ? (state: SeparatorPrimitive.State) => ({ ...surface.style, ...style(state) })
      : { ...surface.style, ...style };
  return (
    <SeparatorPrimitive
      {...surface}
      data-slot="separator"
      orientation={orientation}
      className={mergedClassName}
      style={mergedStyle}
      {...props}
    />
  );
}

export { Separator };
