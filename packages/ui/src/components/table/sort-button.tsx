import type { ComponentProps } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { cn } from "cn";

export type TableSortDirection = "ascending" | "descending" | "none";
export type TableSortButtonProps = Omit<ComponentProps<"button">, "onChange"> & {
  direction?: TableSortDirection;
  onDirectionChange?: (direction: Exclude<TableSortDirection, "none">) => void;
};
export function TableSortButton({
  direction = "none",
  onDirectionChange,
  className,
  children,
  onClick,
  ...props
}: TableSortButtonProps) {
  const Icon =
    direction === "ascending" ? ArrowUp : direction === "descending" ? ArrowDown : ArrowUpDown;
  return (
    <button
      {...props}
      type={props.type ?? "button"}
      data-slot="table-sort-button"
      className={cn(
        "inline-flex cursor-pointer items-center gap-1.5 rounded-sm py-1 text-inherit outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:opacity-50",
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented)
          onDirectionChange?.(direction === "ascending" ? "descending" : "ascending");
      }}
    >
      {children}
      <Icon aria-hidden="true" className="size-3.5 shrink-0 opacity-60" />
    </button>
  );
}
