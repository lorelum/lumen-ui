import type { ComponentProps } from "react";
import { Fieldset as FieldsetPrimitive } from "@base-ui/react/fieldset";
import { cn } from "cn";
import { Separator } from "../separator";

export function FieldSet({ className, ...props }: FieldsetPrimitive.Root.Props) {
  const base = "flex min-w-0 flex-col gap-5";
  return (
    <FieldsetPrimitive.Root
      data-slot="field-set"
      className={
        typeof className === "function"
          ? (state) => cn(base, className(state))
          : cn(base, className)
      }
      {...props}
    />
  );
}

export function FieldLegend({
  className,
  variant = "legend",
  ...props
}: ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn("mb-2 font-medium", variant === "legend" ? "text-base" : "text-sm", className)}
      {...props}
    />
  );
}

export function FieldGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className={cn("@container/field-group flex w-full flex-col gap-5", className)}
      {...props}
    />
  );
}

export function FieldContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="field-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-2", className)}
      {...props}
    />
  );
}

export function FieldTitle({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="field-title"
      className={cn("text-sm leading-5 font-medium", className)}
      {...props}
    />
  );
}

export function FieldSeparator({ children, className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="field-separator"
      className={cn("flex items-center gap-3", className)}
      {...props}
    >
      <Separator className="min-w-0 flex-1" />
      {children && (
        <>
          <span className="shrink-0 text-xs text-muted-foreground">{children}</span>
          <Separator className="min-w-0 flex-1" />
        </>
      )}
    </div>
  );
}
