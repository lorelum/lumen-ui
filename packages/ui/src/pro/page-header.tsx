import type { ComponentPropsWithRef } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useSurfaceMaterial } from "../components/shared/use-surface-material";
import { panelMaterials } from "../components/shared/panel-material";
import type { MaterialInput } from "../themes";
import { cn } from "cn";

export type PageHeaderProps = ComponentPropsWithRef<"div"> & {
  variant?: "default" | "plain";
  material?: MaterialInput;
};
export type PageHeaderLeadingProps = ComponentPropsWithRef<"div">;
export type PageHeaderContentProps = ComponentPropsWithRef<"div">;
export type PageHeaderTitleProps = ComponentPropsWithRef<"h1">;
export type PageHeaderDescriptionProps = ComponentPropsWithRef<"p">;
export type PageHeaderActionsProps = ComponentPropsWithRef<"div">;

function PageHeaderRoot({
  variant = "default",
  material,
  className,
  style,
  ...props
}: PageHeaderProps) {
  const effectiveMaterial = material ?? panelMaterials[variant];
  const {
    className: materialClassName,
    style: materialStyle,
    ...surfaceProps
  } = useSurfaceMaterial(effectiveMaterial, {
    interactive: false,
    shadow: "none",
    edge: "none",
  });
  return (
    <div
      {...mergeProps<"div">(surfaceProps, props)}
      data-slot="page-header"
      data-variant={variant}
      className={cn(
        materialClassName,
        "flex min-w-0 flex-wrap items-center gap-x-4 gap-y-3 px-6 py-4",
        className,
      )}
      style={{ ...materialStyle, ...style }}
    />
  );
}
function PageHeaderLeading({ className, ...props }: PageHeaderLeadingProps) {
  return (
    <div
      {...props}
      data-slot="page-header-leading"
      className={cn("flex shrink-0 items-center gap-2", className)}
    />
  );
}
function PageHeaderContent({ className, ...props }: PageHeaderContentProps) {
  return (
    <div
      {...props}
      data-slot="page-header-content"
      className={cn("min-w-0 flex-1 space-y-1", className)}
    />
  );
}
function PageHeaderTitle({ className, ...props }: PageHeaderTitleProps) {
  return (
    <h1
      {...props}
      data-slot="page-header-title"
      className={cn(
        "text-base leading-6 font-medium tracking-tight text-inherit [overflow-wrap:anywhere]",
        className,
      )}
    />
  );
}
function PageHeaderDescription({ className, ...props }: PageHeaderDescriptionProps) {
  return (
    <p
      {...props}
      data-slot="page-header-description"
      className={cn("text-sm leading-5 text-muted-foreground [overflow-wrap:anywhere]", className)}
    />
  );
}
function PageHeaderActions({ className, ...props }: PageHeaderActionsProps) {
  return (
    <div
      {...props}
      data-slot="page-header-actions"
      className={cn("ml-auto flex max-w-full flex-wrap items-center justify-end gap-2", className)}
    />
  );
}
export const PageHeader = Object.assign(PageHeaderRoot, {
  Leading: PageHeaderLeading,
  Content: PageHeaderContent,
  Title: PageHeaderTitle,
  Description: PageHeaderDescription,
  Actions: PageHeaderActions,
});
