import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { useMaterial, type MaterialInput } from "../themes";

const cardVariants = cva(
  "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-2xl py-(--card-spacing) text-sm text-card-foreground [--card-spacing:--spacing(6)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(4)] *:[img:first-child]:rounded-t-2xl *:[img:last-child]:rounded-b-2xl",
  {
    variants: {
      variant: {
        default: "border border-border bg-card shadow-md",
        soft: "border border-transparent bg-muted",
        plain: "rounded-none border-0 bg-transparent shadow-none",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

const cardMaterials = {
  default: { preset: "panel", tint: "var(--card)", foreground: "var(--card-foreground)" },
  soft: { preset: "balanced", tint: "var(--card)", foreground: "var(--card-foreground)" },
  plain: undefined,
} satisfies Record<
  NonNullable<VariantProps<typeof cardVariants>["variant"]>,
  MaterialInput | undefined
>;

function Card({
  className,
  material,
  style,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "sm";
  material?: MaterialInput;
} & VariantProps<typeof cardVariants>) {
  const effectiveMaterial = material ?? cardMaterials[variant ?? "default"];
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useMaterial(effectiveMaterial, { shadow: "md", interactive: false });
  return (
    <div
      data-slot="card"
      data-size={size}
      data-variant={variant}
      className={cn(
        materialClassName,
        cardVariants({ variant: effectiveMaterial ? null : variant }),
        className,
      )}
      style={{ ...materialStyle, ...style }}
      {...mergeProps<"div">(surfaceProps, props)}
    />
  );
}
function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1.5 px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className,
      )}
      {...props}
    />
  );
}
function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("text-[15px] leading-snug font-medium tracking-tight", className)}
      {...props}
    />
  );
}
function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-[13px] leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  );
}
function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  );
}
function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="card-content" className={cn("px-(--card-spacing)", className)} {...props} />
  );
}
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-b-2xl border-t bg-muted/50 p-(--card-spacing)",
        className,
      )}
      {...props}
    />
  );
}
export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
  cardVariants,
};
