import * as React from "react";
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
  const surface = useMaterial(material);
  return (
    <label
      {...surface}
      data-slot="label"
      className={cn(
        surface.className,
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      style={{ ...surface.style, ...style }}
      {...props}
    />
  );
}

export { Label };
