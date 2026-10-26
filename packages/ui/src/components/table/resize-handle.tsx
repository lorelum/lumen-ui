import { useRef } from "react";
import { useTableColumn } from "./columns";

export function TableResizeHandle({
  columnId,
  label = columnId,
}: {
  columnId: string;
  label?: string;
}) {
  const { column, resize } = useTableColumn(columnId);
  const drag = useRef<{ x: number; width: number; direction: number } | null>(null);
  if (!column?.resizable) return null;
  return (
    <button
      type="button"
      role="separator"
      aria-label={`调整${label}列宽`}
      aria-orientation="vertical"
      aria-valuemin={column.minWidth ?? 80}
      aria-valuemax={column.maxWidth}
      aria-valuenow={Math.round(column.width)}
      className="absolute inset-y-0 -end-1 z-4 flex w-3 touch-none cursor-col-resize items-center justify-center outline-none after:h-5 after:w-px after:rounded-full after:bg-separator hover:after:bg-ring focus-visible:after:bg-ring focus-visible:after:ring-2 focus-visible:after:ring-ring/30"
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = {
          x: event.clientX,
          width: column.width,
          direction: getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1,
        };
      }}
      onPointerMove={(event) => {
        if (!drag.current) return;
        resize?.(
          columnId,
          drag.current.width + (event.clientX - drag.current.x) * drag.current.direction,
        );
      }}
      onPointerUp={(event) => {
        drag.current = null;
        if (event.currentTarget.hasPointerCapture(event.pointerId))
          event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onPointerCancel={() => {
        drag.current = null;
      }}
      onLostPointerCapture={() => {
        drag.current = null;
      }}
      onKeyDown={(event) => {
        const direction = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
        const step = event.shiftKey ? 50 : 10;
        const width =
          event.key === "ArrowRight"
            ? column.width + step * direction
            : event.key === "ArrowLeft"
              ? column.width - step * direction
              : event.key === "Home"
                ? (column.minWidth ?? 80)
                : event.key === "End"
                  ? column.maxWidth
                  : undefined;
        if (width === undefined) return;
        event.preventDefault();
        event.stopPropagation();
        resize?.(columnId, width);
      }}
    />
  );
}
