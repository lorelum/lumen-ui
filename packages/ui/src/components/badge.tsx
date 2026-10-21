import type { CSSProperties } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { useMaterial, type MaterialInput } from "../themes";

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-control border border-transparent px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary/5 text-primary [a]:hover:bg-primary/10",
        success: "bg-success-subtle text-success",
        warning: "bg-warning-subtle text-warning",
        secondary: "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
        outline: "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost: "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-brand-ink underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const badgeForegrounds = {
  default: "var(--primary)",
  success: "var(--success)",
  warning: "var(--warning)",
  secondary: "var(--secondary-foreground)",
  destructive: "var(--destructive)",
  outline: "var(--foreground)",
  ghost: "var(--foreground)",
  link: "var(--brand-ink)",
} satisfies Record<NonNullable<VariantProps<typeof badgeVariants>["variant"]>, string>;

function Badge({
  className,
  variant = "default",
  material,
  style,
  render,
  ...props
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { material?: MaterialInput }) {
  const surface = useMaterial(material ?? "clear");
  const surfaceStyle = {
    ...surface.style,
    ...(!material && { "--lumen-ink": badgeForegrounds[variant ?? "default"] }),
    ...style,
  } as CSSProperties;

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        ...surface,
        className: cn(surface.className, badgeVariants({ variant: null }), className),
        style: surfaceStyle,
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };
