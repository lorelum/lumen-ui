import { useSurfaceMaterial } from "./shared/use-surface-material";
import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { type MaterialInput } from "../themes";

const cardVariants = cva(
  "group/card flex flex-col gap-(--card-spacing) rounded-2xl py-(--card-spacing) text-sm [--card-spacing:--spacing(6)] has-[>img:first-child]:pt-0 has-[>img:last-child]:pb-0 data-[size=sm]:[--card-spacing:--spacing(4)] [&>img:first-child]:rounded-t-[inherit] [&>img:last-child]:rounded-b-[inherit]",
  {
    variants: {
      variant: {
        default: "",
        soft: "",
        plain: "rounded-none text-card-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

const cardMaterials = {
  default: {
    preset: "panel",
    tint: "var(--card)",
    edgeTintStrength: 0,
    foreground: "var(--card-foreground)",
  },
  soft: {
    preset: "balanced",
    tint: "var(--card)",
    edgeTintStrength: 0,
    foreground: "var(--card-foreground)",
  },
  plain: undefined,
} satisfies Record<
  NonNullable<VariantProps<typeof cardVariants>["variant"]>,
  MaterialInput | undefined
>;

type CardProps = React.ComponentProps<"div"> & {
  size?: "default" | "sm";
  material?: MaterialInput;
} & VariantProps<typeof cardVariants>;

function CardRoot({
  className,
  material,
  style,
  size = "default",
  variant = "default",
  ...props
}: CardProps) {
  const effectiveMaterial = material ?? cardMaterials[variant ?? "default"];
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useSurfaceMaterial(effectiveMaterial, {
    shadow: effectiveMaterial ? (variant === "soft" ? "sm" : "md") : "none",
    interactive: false,
  });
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
      className={cn("text-[13px] leading-relaxed opacity-65", className)}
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
        "flex items-center gap-3 px-(--card-spacing) [.border-t]:pt-(--card-spacing)",
        className,
      )}
      {...props}
    />
  );
}
export const Card = /* @__PURE__ */ Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Action: CardAction,
  Content: CardContent,
  Footer: CardFooter,
});

export { cardVariants };
export type { CardProps };
