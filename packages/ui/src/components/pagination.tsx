import { useState, type ComponentProps } from "react";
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
  const changePage = (next: number) => {
    if (disabled || next === current || next < 1 || next > total) return;
    if (page === undefined) setInternalPage(next);
    onPageChange?.(next);
  };
  return (
    <nav
      {...mergeProps<"nav">(surface, props)}
      aria-label={props["aria-label"] ?? "分页"}
      aria-disabled={disabled || undefined}
      data-slot="pagination"
      data-size={size}
      className={cn(materialClass, "inline-flex max-w-full shrink-0 rounded-full p-1", className)}
      style={{ ...materialStyle, ...style }}
    >
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {total > 0 ? `第 ${current} 页，共 ${total} 页` : "暂无分页"}
      </span>
      <ol className="m-0 flex list-none flex-wrap items-center gap-0.5 p-0">
        {showControls && (
          <li>
            <PageButton
              size={size}
              color={color}
              disabled={disabled || current <= 1}
              aria-label="上一页"
              onClick={() => changePage(current - 1)}
            >
              <ChevronLeft aria-hidden="true" className="rtl:rotate-180" />
            </PageButton>
          </li>
        )}
        {paginationRange(current, total, siblingCount, boundaryCount).map((item) => (
          <li key={item}>
            {typeof item === "number" ? (
              <PageButton
                size={size}
                color={color}
                selected={item === current}
                disabled={disabled}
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
          <li>
            <PageButton
              size={size}
              color={color}
              disabled={disabled || current === total}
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
