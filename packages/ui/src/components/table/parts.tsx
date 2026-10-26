import type { ComponentProps, CSSProperties } from "react";
import { cn } from "cn";
import { useTableColumn } from "./columns";
import { TableResizeHandle } from "./resize-handle";
import { TableSortButton, type TableSortDirection } from "./sort-button";

export function TableHeader({ className, ...props }: ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "group-data-sticky/table:[&_th]:sticky group-data-sticky/table:[&_th]:top-0 group-data-sticky/table:[&_th:not([data-sticky])]:z-2 group-data-sticky/table:[&_th]:[background-color:var(--lumen-tint,var(--card))]",
        className,
      )}
      {...props}
    />
  );
}

export function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(
        "[&>tr:last-child>td]:border-b-0 [&>tr:last-child>th]:border-b-0 group-data-striped/table:[&>tr:nth-child(even):not([data-state=selected]):not(:hover:not([aria-disabled=true]))]:[--table-row-fill:var(--surface-striped)] [&>tr:not([data-state=selected]):not([aria-disabled=true]):hover]:[--table-row-fill:var(--accent)] [&>tr[data-state=selected]]:[--table-row-fill:var(--surface-selected)]",
        className,
      )}
      {...props}
    />
  );
}

export function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "font-medium [&>tr>td]:border-b-0 [&>tr>td]:border-t [&>tr>td]:border-separator [&>tr>th]:border-b-0 [&>tr>th]:border-t [&>tr>th]:border-separator",
        className,
      )}
      {...props}
    />
  );
}

export type TableRowProps = ComponentProps<"tr"> & { selected?: boolean; disabled?: boolean };
export function TableRow({ className, selected, disabled, ...props }: TableRowProps) {
  return (
    <tr
      data-slot="table-row"
      data-state={selected ? "selected" : undefined}
      aria-selected={selected}
      aria-disabled={disabled || undefined}
      className={cn(
        "[--table-row-fill:transparent] has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-ring [&>td]:[background-image:linear-gradient(var(--table-row-fill),var(--table-row-fill))] [&>th]:[background-image:linear-gradient(var(--table-row-fill),var(--table-row-fill))] [&>td]:border-b [&>td]:border-separator [&>th]:border-b [&>th]:border-separator",
        className,
      )}
      {...props}
    />
  );
}

type StickyCellProps = {
  column?: string;
  sticky?: "start" | "end";
  stickyOffset?: CSSProperties["insetInlineStart"];
};
export type TableHeadProps = ComponentProps<"th"> &
  StickyCellProps & {
    sortDirection?: TableSortDirection;
    onSortChange?: (direction: Exclude<TableSortDirection, "none">) => void;
  };
export type TableCellProps = ComponentProps<"td"> & StickyCellProps;

function stickyStyle(
  sticky: StickyCellProps["sticky"],
  offset: StickyCellProps["stickyOffset"],
): CSSProperties {
  return sticky === "start"
    ? { insetInlineStart: offset }
    : sticky === "end"
      ? { insetInlineEnd: offset }
      : {};
}

const stickyClasses =
  "sticky [background-color:var(--lumen-tint,var(--card))] data-[sticky=start]:[border-inline-end:1px_solid_var(--separator)] data-[sticky=end]:[border-inline-start:1px_solid_var(--separator)]";

export function TableHead({
  className,
  scope = "col",
  column: columnId,
  sticky: explicitSticky,
  stickyOffset,
  style,
  children,
  sortDirection,
  onSortChange,
  ...props
}: TableHeadProps) {
  const { column } = useTableColumn(columnId);
  const sticky = explicitSticky ?? column?.sticky;
  return (
    <th
      data-slot="table-head"
      scope={scope}
      aria-sort={sortDirection}
      data-column={columnId}
      data-sticky={sticky}
      style={{ ...stickyStyle(sticky, stickyOffset ?? column?.offset ?? 0), ...style }}
      className={cn(
        sticky ? cn(stickyClasses, "z-3") : "relative",
        column?.resizable && "pe-5",
        "px-4 py-3 text-start align-middle text-xs leading-5 font-medium whitespace-nowrap text-muted-foreground group-data-[size=sm]/table:px-3 group-data-[size=sm]/table:py-2",
        className,
      )}
      {...props}
    >
      {onSortChange ? (
        <TableSortButton direction={sortDirection} onDirectionChange={onSortChange}>
          {children}
        </TableSortButton>
      ) : (
        children
      )}
      {columnId && column?.resizable && (
        <TableResizeHandle
          columnId={columnId}
          label={typeof children === "string" ? children : undefined}
        />
      )}
    </th>
  );
}

export function TableCell({
  className,
  column: columnId,
  sticky: explicitSticky,
  stickyOffset,
  style,
  ...props
}: TableCellProps) {
  const { column } = useTableColumn(columnId);
  const sticky = explicitSticky ?? column?.sticky;
  return (
    <td
      data-slot="table-cell"
      data-sticky={sticky}
      style={{ ...stickyStyle(sticky, stickyOffset ?? column?.offset ?? 0), ...style }}
      className={cn(
        sticky && cn(stickyClasses, "z-1"),
        "px-4 py-3 align-middle leading-6 whitespace-nowrap group-data-[size=sm]/table:px-3 group-data-[size=sm]/table:py-2",
        className,
      )}
      {...props}
    />
  );
}

export function TableCaption({ className, ...props }: ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        "px-4 py-3 text-start text-xs leading-5 text-muted-foreground group-data-[size=sm]/table:px-3 group-data-[size=sm]/table:py-2",
        className,
      )}
      {...props}
    />
  );
}
