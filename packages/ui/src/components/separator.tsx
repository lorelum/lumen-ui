import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cn } from "cn";

export type SeparatorProps = SeparatorPrimitive.Props & {
  variant?: "line" | "fade";
  decorative?: boolean;
};

export function Separator({
  className,
  orientation = "horizontal",
  variant = "line",
  decorative = true,
  ...props
}: SeparatorProps) {
  const classes = cn(
    "shrink-0",
    orientation === "horizontal" ? "h-px w-full" : "w-px self-stretch",
    variant === "fade"
      ? cn(
          "from-transparent via-separator to-transparent",
          orientation === "horizontal" ? "bg-linear-to-r" : "bg-linear-to-b",
        )
      : "bg-separator",
  );
  return (
    <SeparatorPrimitive
      data-slot="separator"
      data-variant={variant}
      orientation={orientation}
      role={decorative ? "presentation" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      className={
        typeof className === "function"
          ? (state) => cn(classes, className(state))
          : cn(classes, className)
      }
      {...props}
    />
  );
}
