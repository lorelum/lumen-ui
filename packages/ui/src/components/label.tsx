import type { ComponentProps } from "react";
import { cn } from "cn";

export type LabelProps = ComponentProps<"label">;

export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      data-slot="label"
      data-lumen-label=""
      className={cn(
        "inline-flex items-center gap-2 text-sm leading-5 font-medium select-none peer-disabled:opacity-50 peer-data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
