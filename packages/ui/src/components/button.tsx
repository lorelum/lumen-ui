import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { CSSProperties } from "react";
import { resolveMaterial, useLumenTheme, useMaterial, type MaterialInput } from "../themes";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control text-sm font-medium tracking-[-0.025em] whitespace-nowrap transition-[background-color,color,box-shadow,transform,scale,translate] duration-200 ease-out outline-none select-none [-webkit-tap-highlight-color:transparent] motion-safe:active:enabled:scale-[0.98] motion-reduce:transition-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        solid: "",
        glass: "",
        clear: "",
        flat: "",
      },
      color: {
        default: "",
        primary: "",
        danger: "focus-visible:ring-destructive/20",
      },
      size: {
        default:
          "h-11.5 gap-2.25 px-5.5 has-data-[icon=inline-end]:pr-4.5 has-data-[icon=inline-start]:pl-4.5",
        xs: "h-6 gap-1 rounded-control px-2 text-xs in-data-[slot=button-group]:rounded-control has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-control px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-control has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2.5 px-6 has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
        icon: "size-11.5",
        "icon-xs":
          "size-6 rounded-control in-data-[slot=button-group]:rounded-control [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8 rounded-control in-data-[slot=button-group]:rounded-control",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "solid",
      color: "primary",
      size: "default",
    },
  },
);

const buttonColors = {
  default: "balanced",
  primary: "tinted",
  danger: "danger",
} as const;

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;
type SemanticButtonColor = NonNullable<VariantProps<typeof buttonVariants>["color"]>;
type ButtonColor = SemanticButtonColor | NonNullable<CSSProperties["color"]>;
type ButtonProps = Omit<ButtonPrimitive.Props, "color"> &
  Omit<VariantProps<typeof buttonVariants>, "color"> & {
    color?: ButtonColor | null;
    material?: MaterialInput;
  };

function buttonMaterial(variant: ButtonVariant, color: ButtonColor, tint: string): MaterialInput {
  const foreground = `oklch(from ${tint} var(--control-ink-lightness) min(c, var(--control-ink-chroma)) h)`;
  const surfaceTint = (surface: "glass" | "clear" | "flat") =>
    `oklch(from ${tint} var(--control-${surface}-lightness) min(c, var(--control-${surface}-chroma)) h)`;
  switch (variant) {
    case "solid":
      return {
        preset: color === "danger" ? "danger" : "tinted",
        tint: color === "default" ? "var(--control-solid-default)" : tint,
        foreground:
          color === "default"
            ? "var(--control-solid-default-foreground)"
            : "var(--primary-foreground)",
      };
    case "glass":
      return { preset: "balanced", tint: surfaceTint("glass"), foreground };
    case "clear":
      return { preset: "clear", tint: surfaceTint("clear"), foreground };
    case "flat":
      return {
        preset: "balanced",
        tint: surfaceTint("flat"),
        transmission: 0,
        blur: 0,
        highlight: 0,
        shadow: 0,
        foreground,
      };
  }
}

function Button({
  className,
  material,
  style,
  variant = "solid",
  color = "primary",
  size = "default",
  disabled = false,
  ...props
}: ButtonProps) {
  const { theme, mode } = useLumenTheme();
  const selectedVariant = variant ?? "solid";
  const selectedColor = color ?? "primary";
  const semanticColor =
    selectedColor === "default" || selectedColor === "primary" || selectedColor === "danger"
      ? selectedColor
      : undefined;
  const tint = semanticColor
    ? resolveMaterial(buttonColors[semanticColor], theme, mode).tint
    : selectedColor;
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surface
  } = useMaterial(material ?? buttonMaterial(selectedVariant, selectedColor, tint), {
    interactive: !disabled,
  });
  return (
    <ButtonPrimitive
      {...mergeProps<"button">(surface, props)}
      disabled={disabled}
      data-slot="button"
      data-variant={selectedVariant}
      data-color={selectedColor}
      className={
        typeof className === "function"
          ? (state) =>
              cn(
                surfaceClassName,
                buttonVariants({ variant, color: semanticColor, size }),
                className(state),
              )
          : cn(surfaceClassName, buttonVariants({ variant, color: semanticColor, size }), className)
      }
      style={
        typeof style === "function"
          ? (state) => ({ ...surfaceStyle, ...style(state) })
          : { ...surfaceStyle, ...style }
      }
    />
  );
}

export { Button, buttonVariants };
export type { ButtonColor, ButtonProps };
