import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { useMaterial, type MaterialInput } from "../themes";

function Input({
  className,
  type,
  material,
  style,
  ...props
}: React.ComponentProps<"input"> & { material?: MaterialInput }) {
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surfaceProps
  } = useMaterial(material ?? "balanced", { interactive: !props.disabled });
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        surfaceClassName,
        "relative h-10 w-full min-w-0 rounded-control px-4 py-1 text-base transition-[border-color,box-shadow] outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        className,
      )}
      style={{ ...surfaceStyle, ...style }}
      {...mergeProps<"input">(surfaceProps, props)}
    />
  );
}

export { Input };
