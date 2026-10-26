import { useLayoutEffect, type RefObject } from "react";

type CellRect = Pick<DOMRect, "left" | "right" | "top" | "width" | "height">;
type ClipBounds = { left?: number; right?: number; top?: number };

export function getTableCellClip(rect: CellRect, bounds: ClipBounds) {
  const clamp = (value: number, size: number) => Math.min(size, Math.max(0, value));
  let left = bounds.left === undefined ? 0 : clamp(bounds.left - rect.left, rect.width);
  let right = bounds.right === undefined ? 0 : clamp(rect.right - bounds.right, rect.width);
  const top = bounds.top === undefined ? 0 : clamp(bounds.top - rect.top, rect.height);

  if (left + right > rect.width) right = rect.width - left;
  if (left === 0 && right === 0 && top === 0) return "none";

  const px = (value: number) => `${Math.round(value * 100) / 100}px`;
  return `inset(${px(top)} ${px(right)} 0px ${px(left)})`;
}

type OriginalClip = { value: string; priority: string };

export function useStickyClipping(
  containerRef: RefObject<HTMLDivElement | null>,
  stickyHeader: boolean,
) {
  useLayoutEffect(() => {
    const container = containerRef.current;
    const table = container?.querySelector<HTMLTableElement>(":scope > table[data-slot='table']");
    if (!container || !table) return;

    const headerCells = () =>
      Array.from(table.tHead?.rows ?? []).flatMap((row) =>
        Array.from(row.cells).filter((cell) => cell.tagName === "TH"),
      );
    if (!stickyHeader && !headerCells().some((cell) => cell.dataset.sticky)) return;

    const view = container.ownerDocument.defaultView;
    if (!view) return;

    const originals = new Map<HTMLTableCellElement, OriginalClip>();
    let frame: number | null = null;
    const clipProperty = "--table-cell-clip";
    const restore = (cell: HTMLTableCellElement) => {
      const original = originals.get(cell);
      if (!original) return;
      if (original.value) cell.style.setProperty(clipProperty, original.value, original.priority);
      else cell.style.removeProperty(clipProperty);
      originals.delete(cell);
    };

    const measure = () => {
      frame = null;
      const headers = headerCells();
      const headerRects = headers.map((cell) => ({ cell, rect: cell.getBoundingClientRect() }));
      const direction = view.getComputedStyle(table).direction;
      let leftBoundary = Number.NEGATIVE_INFINITY;
      let rightBoundary = Number.POSITIVE_INFINITY;
      let topBoundary = Number.NEGATIVE_INFINITY;

      for (const { cell, rect } of headerRects) {
        if (stickyHeader) topBoundary = Math.max(topBoundary, rect.bottom);
        if (!cell.dataset.sticky) continue;
        const fixedOnLeft =
          direction === "rtl" ? cell.dataset.sticky === "end" : cell.dataset.sticky === "start";
        if (fixedOnLeft) leftBoundary = Math.max(leftBoundary, rect.right);
        else rightBoundary = Math.min(rightBoundary, rect.left);
      }

      const cells = Array.from(table.rows).flatMap((row) => Array.from(row.cells));
      const cellRects = cells.map((cell) => ({ cell, rect: cell.getBoundingClientRect() }));
      const activeCells = new Set(cells);
      const clips = cellRects.map(({ cell, rect }) => {
        const fixed = Boolean(cell.dataset.sticky);
        const inBody = cell.parentElement?.parentElement?.tagName === "TBODY";
        return {
          cell,
          value: getTableCellClip(rect, {
            left: fixed || !Number.isFinite(leftBoundary) ? undefined : leftBoundary,
            right: fixed || !Number.isFinite(rightBoundary) ? undefined : rightBoundary,
            top: stickyHeader && inBody && Number.isFinite(topBoundary) ? topBoundary : undefined,
          }),
        };
      });

      for (const cell of originals.keys()) if (!activeCells.has(cell)) restore(cell);
      for (const { cell, value } of clips) {
        if (value === "none") {
          restore(cell);
          continue;
        }
        if (!originals.has(cell)) {
          originals.set(cell, {
            value: cell.style.getPropertyValue(clipProperty),
            priority: cell.style.getPropertyPriority(clipProperty),
          });
        }
        if (cell.style.getPropertyValue(clipProperty) !== value) {
          cell.style.setProperty(clipProperty, value);
        }
      }
    };
    const schedule = () => {
      if (frame === null) frame = view.requestAnimationFrame(measure);
    };
    const resize = new ResizeObserver(schedule);
    const observeLayout = () => {
      resize.disconnect();
      resize.observe(container);
      resize.observe(table);
      headerCells().forEach((cell) => resize.observe(cell));
    };
    const mutation = new MutationObserver(() => {
      observeLayout();
      schedule();
    });
    const cleanup = () => {
      if (frame !== null) view.cancelAnimationFrame(frame);
      resize.disconnect();
      mutation.disconnect();
      container.removeEventListener("scroll", schedule);
      for (const cell of originals.keys()) restore(cell);
    };

    observeLayout();
    mutation.observe(table, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-sticky"],
    });
    container.addEventListener("scroll", schedule, { passive: true });
    measure();
    return cleanup;
  });
}
