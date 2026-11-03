import type { ComponentProps } from "react";
import { cn } from "cn";
import { Legend as RechartsLegend, type DefaultLegendContentProps } from "recharts";
import { getPayloadKey, useChart } from "./context";

export type ChartLegendProps = ComponentProps<typeof RechartsLegend>;
export type ChartLegendContentProps = Pick<
  ComponentProps<"div">,
  "className" | "style" | "ref" | "id" | "aria-label"
> &
  Pick<
    DefaultLegendContentProps,
    | "payload"
    | "verticalAlign"
    | "layout"
    | "align"
    | "formatter"
    | "onClick"
    | "onMouseEnter"
    | "onMouseLeave"
  > & {
    hideIcon?: boolean;
    nameKey?: string;
    hiddenKeys?: readonly string[];
    onItemClick?: (dataKey: string) => void;
  };

export function ChartLegend(props: ChartLegendProps) {
  return <RechartsLegend content={<ChartLegendContent />} {...props} />;
}

export function ChartLegendContent({
  className,
  hideIcon = false,
  payload,
  verticalAlign = "bottom",
  nameKey,
  layout = "horizontal",
  align = "center",
  formatter,
  onItemClick,
  hiddenKeys = [],
  onClick,
  onMouseEnter,
  onMouseLeave,
  style,
  ref,
  id,
  "aria-label": ariaLabel,
}: ChartLegendContentProps) {
  const { config } = useChart();
  if (!payload?.length) return null;
  const interactive = Boolean(onItemClick || onClick);
  return (
    <div
      style={style}
      ref={ref}
      id={id}
      aria-label={ariaLabel}
      data-slot="chart-legend-content"
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2 text-xs",
        layout === "vertical" && "flex-col items-start",
        align === "center" ? "justify-center" : align === "right" ? "justify-end" : "justify-start",
        verticalAlign === "top" ? "pb-3" : "pt-3",
        className,
      )}
    >
      {payload
        .filter((item) => item.type !== "none")
        .map((item, index) => {
          const key = getPayloadKey(
            config,
            item,
            `${nameKey ?? (typeof item.dataKey === "string" && item.dataKey in config ? item.dataKey : (item.value ?? item.dataKey ?? "value"))}`,
          );
          const entry = config[key];
          const Icon = entry?.icon;
          const inactive = item.inactive || hiddenKeys.includes(key);
          const itemColor = entry ? `var(--color-${key})` : (item.color ?? "var(--chart-1)");
          const label = entry?.label ?? item.value ?? key;
          const format = item.formatter ?? formatter;
          const content = (
            <>
              {Icon && !hideIcon ? (
                <span className="[&>svg]:size-3" style={{ color: itemColor }}>
                  <Icon />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: itemColor }}
                />
              )}
              <span>{format ? format(item.value, item, index) : label}</span>
            </>
          );
          const classes = cn("inline-flex items-center gap-1.5", inactive && "opacity-40");
          return interactive ? (
            <button
              data-lumen-action=""
              key={`${key}-${index}`}
              type="button"
              aria-pressed={!inactive}
              className={cn(
                classes,
                "rounded-md px-2 py-1 transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              )}
              onClick={(event) => {
                onItemClick?.(key);
                onClick?.(item, index, event);
              }}
              onMouseEnter={(event) => onMouseEnter?.(item, index, event)}
              onMouseLeave={(event) => onMouseLeave?.(item, index, event)}
            >
              {content}
            </button>
          ) : (
            <span
              key={`${key}-${index}`}
              className={classes}
              onMouseEnter={(event) => onMouseEnter?.(item, index, event)}
              onMouseLeave={(event) => onMouseLeave?.(item, index, event)}
            >
              {content}
            </span>
          );
        })}
    </div>
  );
}
