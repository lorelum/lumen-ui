"use client";

import { useId, useMemo, type ComponentProps, type CSSProperties } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import { ResponsiveContainer } from "recharts";
import { useLumenTheme, useMaterial, type MaterialInput } from "../themes";
import { ChartContext, type ChartConfig } from "./chart/context";
import { ChartTooltip, ChartTooltipContent } from "./chart/tooltip";
import { ChartLegend, ChartLegendContent } from "./chart/legend";

export type { ChartConfig } from "./chart/context";
export type { ChartTooltipProps, ChartTooltipContentProps } from "./chart/tooltip";
export type { ChartLegendProps, ChartLegendContentProps } from "./chart/legend";
export type ChartProps = Omit<ComponentProps<"div">, "children"> & {
  config: ChartConfig;
  children: ComponentProps<typeof ResponsiveContainer>["children"];
  variant?: "default" | "plain";
  material?: MaterialInput;
  initialDimension?: { width: number; height: number };
};

const chartMaterial = {
  preset: "panel",
  tint: "var(--card)",
  foreground: "var(--card-foreground)",
  edgeTintStrength: 0,
} satisfies MaterialInput;
const initialSize = { width: 320, height: 200 };

function ChartRoot({
  id,
  className,
  material,
  variant = "default",
  style,
  children,
  config,
  initialDimension = initialSize,
  ...props
}: ChartProps) {
  const uniqueId = useId();
  const chartId = id ?? `chart-${uniqueId}`;
  const { mode } = useLumenTheme();
  const colors = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(config).map(([key, value], index) => [
          `--color-${key}`,
          value.theme?.[mode] ?? value.color ?? `var(--chart-${(index % 5) + 1})`,
        ]),
      ) as CSSProperties,
    [config, mode],
  );
  const context = useMemo(() => ({ config, colors }), [config, colors]);
  const effectiveMaterial = material ?? (variant === "default" ? chartMaterial : undefined);
  const {
    className: materialClass,
    style: materialStyle,
    ...surface
  } = useMaterial(effectiveMaterial, { interactive: false, surface: "control", shadow: "sm" });
  return (
    <ChartContext value={context}>
      <div
        {...mergeProps<"div">(surface, props)}
        id={chartId}
        data-slot="chart"
        data-chart={chartId}
        data-variant={variant}
        className={cn(
          materialClass,
          "relative min-w-0 aspect-video text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-(--separator) [&_.recharts-curve.recharts-tooltip-cursor]:stroke-(--separator) [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-(--separator) [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-accent [&_.recharts-reference-line_[stroke='#ccc']]:stroke-(--separator) [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:outline-offset-2 [&_.recharts-surface:focus-visible]:outline-ring",
          effectiveMaterial && "rounded-2xl p-4",
          className,
        )}
        style={{ ...materialStyle, ...colors, ...style }}
      >
        <ResponsiveContainer initialDimension={initialDimension}>{children}</ResponsiveContainer>
      </div>
    </ChartContext>
  );
}

export const Chart = /* @__PURE__ */ Object.assign(ChartRoot, {
  Tooltip: ChartTooltip,
  TooltipContent: ChartTooltipContent,
  Legend: ChartLegend,
  LegendContent: ChartLegendContent,
});
