import { useSurfaceMaterial } from "./shared/use-surface-material";
import type { CSSProperties } from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { XIcon } from "lucide-react";
import { controlMaterial, useLumenTheme, type MaterialInput } from "../themes";

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1.5 rounded-control font-medium whitespace-nowrap tabular-nums [&>svg]:pointer-events-none [&>svg]:size-(--badge-icon-size) [&>svg]:shrink-0 has-data-[slot=badge-remove]:pr-1",
  {
    variants: {
      variant: { solid: "", glass: "", flat: "", clear: "" },
      size: {
        sm: "h-5 px-2 text-[10px] [--badge-icon-size:0.625rem] [--badge-remove-size:0.875rem]",
        default: "h-6 px-2.5 text-[11px] [--badge-icon-size:0.75rem] [--badge-remove-size:1rem]",
        lg: "h-7 px-3 text-xs [--badge-icon-size:0.875rem] [--badge-remove-size:1.25rem]",
      },
    },
    defaultVariants: { variant: "glass", size: "default" },
  },
);

type BadgeColor =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | NonNullable<CSSProperties["color"]>;
type BadgeProps = Omit<useRender.ComponentProps<"span">, "color"> &
  VariantProps<typeof badgeVariants> & {
    color?: BadgeColor;
    dot?: boolean;
    material?: MaterialInput;
  };

function BadgeRoot({
  className,
  variant = "glass",
  color = "default",
  size = "default",
  dot = false,
  material,
  style,
  render,
  ref,
  children,
  ...props
}: BadgeProps) {
  const { theme, mode } = useLumenTheme();
  const surface = useSurfaceMaterial(
    material ?? controlMaterial(variant ?? "glass", color, theme, mode),
    {
      shadow: "none",
      color: material ? color : undefined,
      interactive: false,
    },
  );

  return useRender({
    defaultTagName: "span",
    ref,
    render,
    state: { slot: "badge", variant, color, size },
    props: {
      ...mergeProps<"span">(
        {
          ...surface,
          className: cn(surface.className, badgeVariants({ variant, size }), className),
          style: { ...surface.style, ...style },
          children: (
            <>
              {dot && (
                <span
                  aria-hidden="true"
                  data-slot="badge-dot"
                  className="size-1.5 shrink-0 rounded-full bg-current"
                />
              )}
              {children}
            </>
          ),
        },
        props,
      ),
      "data-lumen-action": "auto",
    },
  });
}

type BadgeRemoveProps = Omit<ButtonPrimitive.Props, "children" | "aria-label"> & {
  "aria-label": string;
};

function BadgeRemove({ className, ...props }: BadgeRemoveProps) {
  const base =
    "inline-flex size-(--badge-remove-size) shrink-0 items-center justify-center rounded-full text-current opacity-65 transition-opacity hover:bg-accent hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-35 motion-reduce:transition-none";
  return (
    <ButtonPrimitive
      {...props}
      type="button"
      data-slot="badge-remove"
      data-lumen-action=""
      className={
        typeof className === "function"
          ? (state) => cn(base, className(state))
          : cn(base, className)
      }
    >
      <XIcon aria-hidden="true" className="pointer-events-none size-(--badge-icon-size)" />
    </ButtonPrimitive>
  );
}

const Badge = Object.assign(BadgeRoot, { Remove: BadgeRemove });
export { Badge, badgeVariants };
export type { BadgeProps, BadgeColor, BadgeRemoveProps };
