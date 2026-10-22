import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useMaterial, type MaterialInput } from "../themes";

function Label({
  className,
  material,
  style,
  ...props
}: React.ComponentProps<"label"> & {
  material?: MaterialInput;
}) {
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useMaterial(material);
  return (
    <label
      data-slot="label"
      className={cn(
        materialClassName,
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      style={{ ...materialStyle, ...style }}
      {...mergeProps<"label">(surfaceProps, props)}
    />
  );
}

export { Label };
