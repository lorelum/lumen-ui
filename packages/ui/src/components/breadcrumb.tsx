import type { ComponentProps } from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { ChevronRightIcon, EllipsisIcon } from "lucide-react";
import { cn } from "cn";
import { Button, type ButtonProps } from "./button";

export type BreadcrumbProps = ComponentProps<"nav">;
export type BreadcrumbListProps = ComponentProps<"ol">;
export type BreadcrumbItemProps = ComponentProps<"li">;
export type BreadcrumbLinkProps = useRender.ComponentProps<"a">;
export type BreadcrumbPageProps = ComponentProps<"span">;
export type BreadcrumbSeparatorProps = ComponentProps<"li">;
export type BreadcrumbEllipsisProps = ButtonProps;

function BreadcrumbRoot({ "aria-label": label = "面包屑导航", ...props }: BreadcrumbProps) {
  return <nav data-slot="breadcrumb" aria-label={label} {...props} />;
}

function BreadcrumbList({ className, ...props }: BreadcrumbListProps) {
  return (
    <ol
      {...props}
      data-slot="breadcrumb-list"
      className={cn(
        "m-0 flex min-w-0 list-none flex-wrap items-center gap-x-2 gap-y-1.5 p-0 text-sm leading-6",
        className,
      )}
    />
  );
}

function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return (
    <li
      {...props}
      data-slot="breadcrumb-item"
      className={cn("inline-flex min-w-0 items-center gap-1.5", className)}
    />
  );
}

function BreadcrumbLink({ render, ref, className, ...props }: BreadcrumbLinkProps) {
  return useRender({
    defaultTagName: "a",
    render,
    ref,
    state: { slot: "breadcrumb-link" },
    props: {
      ...mergeProps<"a">(
        {
          className: cn(
            "inline-flex min-w-0 items-center gap-1.5 rounded-sm text-muted-foreground no-underline transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none [&_svg]:size-3.5 [&_svg]:shrink-0",
            className,
          ),
        },
        props,
      ),
      "data-lumen-action": "auto",
    },
  });
}

function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return (
    <span
      {...props}
      data-slot="breadcrumb-page"
      aria-current="page"
      className={cn(
        "inline-flex min-w-0 items-center gap-1.5 font-medium text-foreground [&_svg]:size-3.5 [&_svg]:shrink-0",
        className,
      )}
    />
  );
}

function BreadcrumbSeparator({ className, children, ...props }: BreadcrumbSeparatorProps) {
  return (
    <li
      {...props}
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center text-muted-foreground/50 [&_svg]:size-3.5",
        className,
      )}
    >
      {children ?? <ChevronRightIcon className="rtl:rotate-180" />}
    </li>
  );
}

function BreadcrumbEllipsis({
  children,
  "aria-label": label = "显示更多层级",
  ...props
}: BreadcrumbEllipsisProps) {
  return (
    <Button
      variant="clear"
      color="default"
      size="icon-xs"
      aria-label={label}
      {...props}
      data-slot="breadcrumb-ellipsis"
    >
      {children ?? <EllipsisIcon aria-hidden="true" />}
    </Button>
  );
}

export const Breadcrumb = /* @__PURE__ */ Object.assign(BreadcrumbRoot, {
  List: BreadcrumbList,
  Item: BreadcrumbItem,
  Link: BreadcrumbLink,
  Page: BreadcrumbPage,
  Separator: BreadcrumbSeparator,
  Ellipsis: BreadcrumbEllipsis,
});
