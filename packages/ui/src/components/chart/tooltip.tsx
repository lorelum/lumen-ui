import { useSurfaceMaterial } from "../shared/use-surface-material";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "cn";
import {
  Tooltip as RechartsTooltip,
  type TooltipValueType,
  type DefaultTooltipContentProps,
} from "recharts";
import { type MaterialInput } from "../../themes";
import { floatingMaterial, floatingSurfaceOptions } from "../shared/floating-material";
import { useChart, getPayloadKey, getPayloadValue } from "./context";

type Name = string | number;
export type ChartTooltipProps = ComponentProps<typeof RechartsTooltip>;
export type ChartTooltipContentProps = Pick<
  DefaultTooltipContentProps<TooltipValueType, Name>,
  | "payload"
  | "label"
  | "labelFormatter"
  | "formatter"
  | "labelClassName"
  | "itemSorter"
  | "accessibilityLayer"
> &
  Pick<ComponentProps<"div">, "className" | "style" | "ref" | "id" | "aria-label"> & {
    active?: boolean;
    material?: MaterialInput;
    indicator?: "dot" | "line" | "dashed";
    hideLabel?: boolean;
    hideIndicator?: boolean;
    color?: string;
    nameKey?: string;
    labelKey?: string;
  };

export function ChartTooltip(props: ChartTooltipProps) {
  return <RechartsTooltip animationDuration={160} content={<ChartTooltipContent />} {...props} />;
}

function formatValue(value: TooltipValueType | undefined): ReactNode {
  if (Array.isArray(value))
    return value
      .map((part) => (typeof part === "number" ? part.toLocaleString() : part))
      .join(" – ");
  return typeof value === "number" ? value.toLocaleString() : value == null ? "—" : String(value);
}

export function ChartTooltipContent({
  active,
  accessibilityLayer,
  payload,
  className,
  style,
  ref,
  id,
  "aria-label": ariaLabel,
  material = floatingMaterial,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  itemSorter,
  color,
  nameKey,
  labelKey,
}: ChartTooltipContentProps) {
  const { config, colors } = useChart();
  const {
    className: materialClass,
    style: materialStyle,
    ...surface
  } = useSurfaceMaterial(material, floatingSurfaceOptions);
  const items = payload?.filter((item) => item.type !== "none") ?? [];
  if (itemSorter) {
    const sortValue =
      typeof itemSorter === "function"
        ? itemSorter
        : (item: (typeof items)[number]) => item[itemSorter];
    items.sort((a, b) => {
      const left = sortValue(a);
      const right = sortValue(b);
      return typeof left === "number" && typeof right === "number"
        ? left - right
        : String(left ?? "").localeCompare(String(right ?? ""));
    });
  }
  if (!active || !items.length) return null;
  const first = items[0];
  const labelConfigKey = getPayloadKey(
    config,
    first,
    `${labelKey ?? first.dataKey ?? first.name ?? "value"}`,
  );
  const rawLabel = labelKey ? getPayloadValue(first, labelKey) : label;
  const heading = labelKey
    ? (config[labelConfigKey]?.label ??
      (typeof rawLabel === "string" || typeof rawLabel === "number" ? rawLabel : label))
    : typeof label === "string"
      ? (config[label]?.label ?? label)
      : label;
  const title = labelFormatter ? labelFormatter(heading, items) : heading;
  return (
    <div
      {...surface}
      ref={ref}
      id={id}
      aria-label={ariaLabel}
      role={accessibilityLayer ? "status" : undefined}
      aria-live={accessibilityLayer ? "assertive" : undefined}
      data-slot="chart-tooltip-content"
      className={cn(materialClass, "grid min-w-40 gap-2 rounded-xl px-3 py-2.5 text-xs", className)}
      style={{ ...materialStyle, ...colors, ...style }}
    >
      {!hideLabel && title != null && title !== "" && (
        <div className={cn("font-medium", labelClassName)}>{title}</div>
      )}
      <div className="grid gap-2">
        {items.map((item, index) => {
          const key = getPayloadKey(
            config,
            item,
            `${nameKey ?? (typeof item.dataKey === "string" && item.dataKey in config ? item.dataKey : (item.name ?? item.dataKey ?? "value"))}`,
          );
          const entry = config[key];
          const Icon = entry?.icon;
          const itemColor =
            color ??
            (entry ? `var(--color-${key})` : (item.color ?? item.fill ?? "var(--chart-1)"));
          const format = item.formatter ?? formatter;
          const result = format?.(item.value, item.name, item, index, items);
          if (format && result == null) return null;
          const value =
            result == null ? formatValue(item.value) : Array.isArray(result) ? result[0] : result;
          const name = Array.isArray(result) ? result[1] : (entry?.label ?? item.name ?? key);
          return (
            <div key={`${key}-${index}`} className="flex items-center gap-2.5">
              {!hideIndicator &&
                (Icon ? (
                  <span className="shrink-0 [&>svg]:size-3" style={{ color: itemColor }}>
                    <Icon />
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "shrink-0",
                      indicator === "dot" && "size-2 rounded-full",
                      indicator === "line" && "h-3.5 w-1 rounded-full",
                      indicator === "dashed" && "h-3.5 w-0 border-l-2 border-dashed",
                    )}
                    style={{
                      backgroundColor: indicator === "dashed" ? undefined : itemColor,
                      borderColor: itemColor,
                    }}
                  />
                ))}
              <span className="flex-1 opacity-65">{name}</span>
              <span className="font-medium tabular-nums">
                {value}
                {item.unit}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
