import * as React from "react";
import { ChevronRight, FileText } from "lucide-react";
import { cn } from "cn";
import { Button, type ButtonProps } from "../components/button";

export type SourcesProps = React.ComponentPropsWithRef<"ol">;
export type SourcesItemProps = Omit<ButtonProps, "children" | "title"> & {
  title: string;
  description?: string;
  index?: number;
  active?: boolean;
};
function SourcesRoot({ className, "aria-label": label = "参考来源", ...props }: SourcesProps) {
  return (
    <ol
      {...props}
      aria-label={label}
      data-slot="sources"
      className={cn("m-0 flex min-w-0 list-none flex-col gap-1 p-0", className)}
    />
  );
}
function SourcesItem({
  title,
  description,
  index,
  active = false,
  className,
  ...props
}: SourcesItemProps) {
  const base =
    "h-auto w-full min-w-0 justify-start gap-3 rounded-xl px-3 py-3 text-start whitespace-normal data-active:bg-accent data-active:text-accent-foreground";
  return (
    <li className="min-w-0">
      <Button
        variant="flat"
        color="default"
        aria-current={active ? "true" : undefined}
        {...props}
        data-source-item=""
        data-active={active || undefined}
        className={
          typeof className === "function"
            ? (state) => cn(base, className(state))
            : cn(base, className)
        }
      >
        <span
          aria-hidden="true"
          className="flex size-6 shrink-0 items-center justify-center text-xs tabular-nums text-muted-foreground"
        >
          {index ?? <FileText className="size-4" />}
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="truncate text-sm font-medium">{title}</span>
          {description && (
            <span className="line-clamp-2 text-xs font-normal text-muted-foreground">
              {description}
            </span>
          )}
        </span>
        <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
      </Button>
    </li>
  );
}
export const Sources = Object.assign(SourcesRoot, { Item: SourcesItem });
