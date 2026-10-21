import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { useMaterial, type MaterialInput } from "../themes";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-control text-sm font-medium tracking-[-0.025em] whitespace-nowrap transition-[background-color,color,box-shadow,transform,filter] duration-150 outline-none select-none [-webkit-tap-highlight-color:transparent] hover:enabled:brightness-[1.04] active:enabled:scale-[0.97] motion-reduce:transition-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: "",
        secondary: "",
        clear: "",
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
      variant: "primary",
      size: "default",
    },
  },
);

const buttonMaterials = {
  primary: "tinted",
  secondary: "balanced",
  danger: "danger",
  clear: "clear",
} satisfies Record<NonNullable<VariantProps<typeof buttonVariants>["variant"]>, MaterialInput>;

function Button({
  className,
  material,
  style,
  variant = "primary",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants> & { material?: MaterialInput }) {
  const surface = useMaterial(material ?? buttonMaterials[variant ?? "primary"]);
  return (
    <ButtonPrimitive
      {...surface}
      data-slot="button"
      className={
        typeof className === "function"
          ? (state) =>
              cn(
                surface.className,
                buttonVariants({ variant: material ? null : variant, size }),
                className(state),
              )
          : cn(
              surface.className,
              buttonVariants({ variant: material ? null : variant, size }),
              className,
            )
      }
      style={
        typeof style === "function"
          ? (state) => ({ ...surface.style, ...style(state) })
          : { ...surface.style, ...style }
      }
      {...props}
    />
  );
}

export { Button, buttonVariants };
