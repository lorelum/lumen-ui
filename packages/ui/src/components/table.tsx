import { useSurfaceMaterial } from "./shared/use-surface-material";
import { useCallback, useRef, type ComponentProps, type RefCallback } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { TableColumnLayout, type TableColumnLayoutProps } from "./table/columns";
import { useStickyClipping } from "./table/use-sticky-clipping";
import {
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./table/parts";
import { TableSortButton } from "./table/sort-button";
import { TableLoading, TableState, TableToolbar } from "./table/feedback";
import { useTableSelection } from "./table/selection";
import { type MaterialColor, type MaterialInput } from "../themes";
import { ScrollArea } from "./scroll-area";

export type TableProps = ComponentProps<"table"> &
  TableColumnLayoutProps & {
    variant?: "default" | "plain";
    size?: "default" | "sm";
    color?: MaterialColor;
    striped?: boolean;
    stickyHeader?: boolean;
    material?: MaterialInput;
    loading?: boolean;
    loadingLabel?: string;
    containerProps?: Omit<ComponentProps<"div">, "children">;
  };

const tableMaterial: MaterialInput = {
  preset: "panel",
  tint: "var(--card)",
  transmission: 0,
  blur: 0,
  foreground: "var(--card-foreground)",
  edgeTintStrength: 0,
};

function TableRoot({
  className,
  variant = "default",
  size = "default",
  color = "default",
  striped = false,
  stickyHeader = false,
  material,
  containerProps,
  columns,
  columnWidths,
  defaultColumnWidths,
  onColumnWidthsChange,
  loading = false,
  loadingLabel = "正在更新",
  children,
  style,
  ...props
}: TableProps) {
  const effectiveMaterial =
    material ?? (variant === "plain" ? undefined : color === "default" ? tableMaterial : "panel");
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surfaceProps
  } = useSurfaceMaterial(effectiveMaterial, {
    color,
    colorTone: "subtle",
    interactive: false,
    shadow: effectiveMaterial ? "sm" : "none",
  });
  const {
    className: containerClassName,
    style: containerStyle,
    ref: containerPropsRef,
    ...viewportProps
  } = containerProps ?? {};
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mergedContainerRef = useCallback<RefCallback<HTMLDivElement>>(
    (element) => {
      containerRef.current = element;
      if (typeof containerPropsRef === "function") {
        const cleanup = containerPropsRef(element);
        return () => {
          if (typeof cleanup === "function") cleanup();
          else containerPropsRef(null);
          if (containerRef.current === element) containerRef.current = null;
        };
      }
      if (containerPropsRef) containerPropsRef.current = element;
      return () => {
        if (containerPropsRef && containerPropsRef.current === element) {
          containerPropsRef.current = null;
        }
        if (containerRef.current === element) containerRef.current = null;
      };
    },
    [containerPropsRef],
  );
  useStickyClipping(containerRef, stickyHeader);
  return (
    <TableColumnLayout
      columns={columns}
      columnWidths={columnWidths}
      defaultColumnWidths={defaultColumnWidths}
      onColumnWidthsChange={onColumnWidthsChange}
    >
      {(layout) => (
        <ScrollArea className="w-full min-w-0" style={{ overflow: "visible" }}>
          <ScrollArea.Viewport
            render={<div data-slot="table-container" />}
            {...mergeProps<"div">(surfaceProps, viewportProps)}
            ref={mergedContainerRef}
            className={cn(
              surfaceClassName,
              "relative isolate w-full min-w-0",
              effectiveMaterial && "rounded-xl",
              containerClassName,
            )}
            style={{ ...surfaceStyle, ...containerStyle }}
          >
            {loading && (
              <div role="status" className="pointer-events-none sticky top-0 start-0 z-5 h-0">
                <span className="absolute top-2 end-3 flex items-center gap-2 rounded-full bg-card px-3 py-1 text-xs text-muted-foreground shadow-sm">
                  <span className="size-2 rounded-full bg-primary motion-safe:animate-pulse" />
                  {loadingLabel}
                </span>
              </div>
            )}
            <ScrollArea.Content
              role="table"
              style={{ minWidth: undefined }}
              render={
                <table
                  data-slot="table"
                  aria-busy={loading || undefined}
                  data-size={size}
                  data-striped={striped ? "" : undefined}
                  data-sticky={stickyHeader ? "" : undefined}
                  data-variant={variant}
                  className={cn(
                    "group/table w-full border-separate border-spacing-0 caption-bottom text-sm",
                    layout.length > 0 && "table-fixed",
                    className,
                  )}
                  style={{
                    ...(layout.length > 0
                      ? { width: layout.reduce((sum, column) => sum + column.width, 0) }
                      : {}),
                    ...style,
                  }}
                  {...props}
                />
              }
            >
              {layout.length > 0 && (
                <colgroup>
                  {layout.map((column) => (
                    <col key={column.id} style={{ width: column.width }} />
                  ))}
                </colgroup>
              )}
              {children}
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar />
          <ScrollArea.Scrollbar orientation="horizontal" />
          <ScrollArea.Corner />
        </ScrollArea>
      )}
    </TableColumnLayout>
  );
}

export const Table = /* @__PURE__ */ Object.assign(TableRoot, {
  Header: TableHeader,
  Body: TableBody,
  Footer: TableFooter,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
  Caption: TableCaption,
  SortButton: TableSortButton,
  Loading: TableLoading,
  State: TableState,
  Toolbar: TableToolbar,
});

export type { TableHeadProps, TableCellProps, TableRowProps } from "./table/parts";

export type { TableColumn, TableColumnWidths, TableColumnLayoutProps } from "./table/columns";
export type { TableSortDirection, TableSortButtonProps } from "./table/sort-button";
export type { UseTableSelectionOptions, TableSelection } from "./table/selection";
export type { TableSelectionMode } from "./table/selection-state";
export type { TableLoadingProps, TableStateProps } from "./table/feedback";
export { useTableSelection };
