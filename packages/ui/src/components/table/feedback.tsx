import type { ComponentProps, ReactNode } from "react";
import { cn } from "cn";
import { TableCell, TableRow } from "./parts";

export type TableStateProps = Omit<ComponentProps<"tr">, "children"> & {
  colSpan: number;
  children: ReactNode;
  cellClassName?: string;
};

export function TableState({ colSpan, children, cellClassName, ...rowProps }: TableStateProps) {
  return (
    <tr data-slot="table-state" {...rowProps}>
      <td
        colSpan={colSpan}
        className={cn("px-4 py-10 text-center text-muted-foreground", cellClassName)}
      >
        {children}
      </td>
    </tr>
  );
}

export type TableLoadingProps = {
  columns: number;
  rows?: number;
  label?: string;
};

const skeletonWidths = ["w-3/4", "w-1/2", "w-2/3"] as const;

export function TableLoading({ columns, rows = 4, label = "正在加载" }: TableLoadingProps) {
  const columnCount = Math.max(1, Math.floor(columns));
  const rowCount = Math.max(0, Math.floor(rows));

  return Array.from({ length: rowCount }, (_, rowIndex) => (
    <TableRow key={rowIndex} data-slot="table-loading-row" aria-busy="true">
      {Array.from({ length: columnCount }, (_, columnIndex) => (
        <TableCell key={columnIndex}>
          {rowIndex === 0 && columnIndex === 0 ? (
            <span role="status" className="sr-only">
              {label}
            </span>
          ) : null}
          <div className="flex h-6 items-center" aria-hidden="true">
            <div
              className={cn(
                "h-4 animate-pulse rounded-md bg-muted/50 motion-reduce:animate-none",
                skeletonWidths[(columnIndex + rowIndex) % skeletonWidths.length],
              )}
            />
          </div>
        </TableCell>
      ))}
    </TableRow>
  ));
}

export function TableToolbar({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="table-toolbar"
      className={cn("flex flex-wrap items-center justify-between gap-3", className)}
      {...props}
    />
  );
}
