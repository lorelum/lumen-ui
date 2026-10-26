import { createContext, useContext, useState, type ReactNode } from "react";

export type TableColumn = {
  id: string;
  width?: number;
  minWidth?: number;
  maxWidth?: number;
  sticky?: "start" | "end";
  resizable?: boolean;
};
export type TableColumnWidths = Record<string, number>;
export type TableColumnLayoutProps = {
  columns?: readonly TableColumn[];
  columnWidths?: TableColumnWidths;
  defaultColumnWidths?: TableColumnWidths;
  onColumnWidthsChange?: (widths: TableColumnWidths) => void;
};
export function clampColumnWidth(column: TableColumn, width: number) {
  const minimum = column.minWidth ?? 80;
  return Math.max(minimum, Math.min(column.maxWidth ?? Infinity, width));
}
export function getColumnLayout(columns: readonly TableColumn[], widths: TableColumnWidths) {
  const sizes = columns.map((column) =>
    clampColumnWidth(column, widths[column.id] ?? column.width ?? 160),
  );
  return columns.map((column, index) => ({
    ...column,
    width: sizes[index]!,
    offset:
      column.sticky === "start"
        ? columns
            .slice(0, index)
            .reduce((sum, item, i) => sum + (item.sticky === "start" ? sizes[i]! : 0), 0)
        : columns
            .slice(index + 1)
            .reduce((sum, item, i) => sum + (item.sticky === "end" ? sizes[index + 1 + i]! : 0), 0),
  }));
}

type ColumnLayout = ReturnType<typeof getColumnLayout>;
const ColumnContext = createContext<{
  columns: ColumnLayout;
  resize: (id: string, width: number) => void;
} | null>(null);
export function useTableColumn(id?: string) {
  const context = useContext(ColumnContext);
  return { column: context?.columns.find((column) => column.id === id), resize: context?.resize };
}
export function TableColumnLayout({
  columns = [],
  columnWidths,
  defaultColumnWidths = {},
  onColumnWidthsChange,
  children,
}: TableColumnLayoutProps & { children: (layout: ColumnLayout) => ReactNode }) {
  const [internalWidths, setInternalWidths] = useState(defaultColumnWidths);
  const widths = columnWidths ?? internalWidths;
  const layout = getColumnLayout(columns, widths);
  const resize = (id: string, width: number) => {
    const column = columns.find((item) => item.id === id);
    if (!column) return;
    const next = { ...widths, [id]: clampColumnWidth(column, width) };
    if (columnWidths === undefined) setInternalWidths(next);
    onColumnWidthsChange?.(next);
  };
  return (
    <ColumnContext.Provider value={{ columns: layout, resize }}>
      {children(layout)}
    </ColumnContext.Provider>
  );
}
