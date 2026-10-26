import { useRef, useState, type CSSProperties, type ComponentProps } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { ChevronLeft, ChevronRight, Ellipsis } from "lucide-react";
import { cn } from "cn";
import {
  controlMaterial,
  useLumenTheme,
  useMaterial,
  type MaterialColor,
  type MaterialInput,
} from "../themes";
import { PageButton, pageSizes, type PaginationSize } from "./pagination/page-button";
import { paginationRange } from "./pagination/range";
import { usePaginationIndicator } from "./pagination/use-indicator";

export type PaginationProps = Omit<ComponentProps<"nav">, "color" | "children"> & {
  pageCount: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  disabled?: boolean;
  size?: PaginationSize;
  color?: MaterialColor;
  material?: MaterialInput;
  siblingCount?: number;
  boundaryCount?: number;
  showControls?: boolean;
};

export function Pagination({
  pageCount,
  page,
  defaultPage = 1,
  onPageChange,
  disabled = false,
  size = "default",
  color = "default",
  material,
  siblingCount = 1,
  boundaryCount = 1,
  showControls = true,
  className,
  style,
  ...props
}: PaginationProps) {
  const [internalPage, setInternalPage] = useState(defaultPage);
  const total = Math.max(0, Math.floor(pageCount));
  const current = total === 0 ? 0 : Math.min(total, Math.max(1, Math.floor(page ?? internalPage)));
  const { theme, mode } = useLumenTheme();
  const {
    className: materialClass,
    style: materialStyle,
    ...surface
  } = useMaterial(material ?? controlMaterial("clear", "default", theme, mode), {
    interactive: false,
    surface: "control",
    shadow: "sm",
  });
  const items = paginationRange(current, total, siblingCount, boundaryCount);
  const layoutKey = `${size}:${showControls}:${items.join(",")}`;
  const { listRef, indicatorRef, onClickCapture } = usePaginationIndicator(
    current,
    layoutKey,
    disabled,
  );
  const selectedSurface = useMaterial(controlMaterial("glass", color, theme, mode), {
    interactive: false,
    surface: "control",
    shadow: "sm",
  });
  const { className: selectedClass, style: selectedStyle, ...selectedProps } = selectedSurface;
  const {
    className: motionClass,
    style: motionStyle,
    ...motionProps
  } = useMaterial(
    { preset: "clear", transmission: 100, blur: 0 },
    { color, interactive: false, shadow: "sm" },
  );
  const interactionKey = `${current}:${layoutKey}`;
  const [hoverLayout, setHoverLayout] = useState<string | null>(null);
  const pointerPosition = useRef<{ x: number; y: number } | null>(null);
  const changePage = (next: number) => {
    if (disabled || next === current || next < 1 || next > total) return;
    setHoverLayout(null);
    if (page === undefined) setInternalPage(next);
    onPageChange?.(next);
  };
  return (
    <nav
      {...mergeProps<"nav">(surface, props, {
        onPointerDown(event) {
          setHoverLayout(null);
          pointerPosition.current = { x: event.clientX, y: event.clientY };
        },
        onPointerMove(event) {
          if (indicatorRef.current?.hasAttribute("data-pagination-held")) return;
          const previous = pointerPosition.current;
          if (!previous || previous.x !== event.clientX || previous.y !== event.clientY) {
            pointerPosition.current = { x: event.clientX, y: event.clientY };
            setHoverLayout(interactionKey);
          }
        },
        onPointerLeave() {
          pointerPosition.current = null;
        },
      })}
      aria-label={props["aria-label"] ?? "分页"}
      aria-disabled={disabled || undefined}
      data-slot="pagination"
      data-size={size}
      data-page-hover={hoverLayout === interactionKey ? "" : undefined}
      className={cn(
        materialClass,
        "group/pagination inline-flex max-w-full shrink-0 rounded-full p-1",
        className,
      )}
      style={
        {
          ...materialStyle,
          "--pagination-indicator-opacity": disabled ? 0.35 : 1,
          "--pagination-selected-foreground": selectedStyle?.["--lumen-ink" as keyof CSSProperties],
          ...style,
        } as CSSProperties
      }
    >
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {total > 0 ? `第 ${current} 页，共 ${total} 页` : "暂无分页"}
      </span>
      <ol
        ref={listRef}
        onClickCapture={onClickCapture}
        className="relative m-0 flex list-none flex-wrap items-center gap-0.5 p-0"
      >
        <li
          ref={indicatorRef}
          aria-hidden="true"
          role="presentation"
          data-slot="pagination-indicator"
          className="pointer-events-none absolute top-0 left-0 rounded-full"
          style={{ opacity: 0 }}
        >
          <span data-slot="pagination-highlight" className="absolute inset-0 rounded-[inherit]">
            <span
              {...selectedProps}
              data-pagination-layer="rest"
              className={cn(selectedClass, "absolute inset-0 rounded-[inherit]")}
              style={selectedStyle}
            />
            <span
              {...motionProps}
              data-pagination-layer="active"
              className={cn(motionClass, "absolute inset-0 rounded-[inherit]")}
              style={motionStyle}
            />
          </span>
        </li>
        {showControls && (
          <li className="flex items-center">
            <PageButton
              size={size}
              disabled={disabled || current <= 1}
              data-page={current - 1}
              aria-label="上一页"
              onClick={() => changePage(current - 1)}
            >
              <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />
            </PageButton>
          </li>
        )}
        {items.map((item) => (
          <li key={item} className="flex items-center">
            {typeof item === "number" ? (
              <PageButton
                size={size}
                selected={item === current}
                disabled={disabled}
                data-page={item}
                data-page-item=""
                aria-label={`第 ${item} 页`}
                aria-current={item === current ? "page" : undefined}
                onClick={() => changePage(item)}
              >
                {item}
              </PageButton>
            ) : (
              <span
                aria-hidden="true"
                data-slot="pagination-ellipsis"
                className={cn(
                  "inline-flex items-center justify-center opacity-50",
                  pageSizes[size],
                )}
              >
                <Ellipsis className="size-4" />
              </span>
            )}
          </li>
        ))}
        {showControls && (
          <li className="flex items-center">
            <PageButton
              size={size}
              disabled={disabled || current === total}
              data-page={current + 1}
              aria-label="下一页"
              onClick={() => changePage(current + 1)}
            >
              <ChevronRight aria-hidden="true" className="rtl:rotate-180" />
            </PageButton>
          </li>
        )}
      </ol>
    </nav>
  );
}
export type { PaginationSize } from "./pagination/page-button";
