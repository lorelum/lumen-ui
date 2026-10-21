"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "cn";
import { CheckIcon } from "lucide-react";
import { useMaterial, type MaterialInput } from "../themes";

function Checkbox({
  className,
  material,
  style,
  ...props
}: CheckboxPrimitive.Root.Props & { material?: MaterialInput }) {
  const surface = useMaterial(material ?? "clear");
  const baseClassName =
    "peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40";
  const checkedStateClassName = material
    ? ""
    : "data-checked:!border-primary data-checked:!bg-primary data-checked:!text-primary-foreground group-has-[:focus-visible]/field-label:data-checked:!border-primary dark:data-checked:!bg-primary";
  const rootClassName: CheckboxPrimitive.Root.Props["className"] =
    typeof className === "function"
      ? (state) => cn(surface.className, baseClassName, checkedStateClassName, className(state))
      : cn(surface.className, baseClassName, checkedStateClassName, className);
  const rootStyle: CheckboxPrimitive.Root.Props["style"] =
    typeof style === "function"
      ? (state) => ({ ...surface.style, ...style(state) })
      : { ...surface.style, ...style };
  return (
    <CheckboxPrimitive.Root
      {...surface}
      data-slot="checkbox"
      className={rootClassName}
      style={rootStyle}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        <CheckIcon />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
