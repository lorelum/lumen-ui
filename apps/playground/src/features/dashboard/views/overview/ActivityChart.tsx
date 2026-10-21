import { useId } from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@lorelum/lumen-ui/components/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@lorelum/lumen-ui/components/chart";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@lorelum/lumen-ui/components/select";
import { activity } from "../../model/demo-data";
import type { DateRange } from "../../model/project";

const config = {
  completed: { label: "已完成", color: "var(--chart-1)" },
  created: { label: "新增任务", color: "var(--chart-2)" },
} satisfies ChartConfig;
const ranges = [
  { value: "month", label: "10 月完整样本" },
  { value: "week", label: "最后 7 天样本" },
];

export function ActivityChart({
  range,
  onRangeChange,
  overlay,
}: {
  range: DateRange;
  onRangeChange: (range: DateRange) => void;
  overlay: HTMLElement | null;
}) {
  const gradientId = useId().replaceAll(":", "");
  const data = range === "week" ? activity.slice(-4) : activity;
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>任务完成趋势</CardTitle>
        <CardDescription>任务完成与新增数量</CardDescription>
        <CardAction>
          <Select
            items={ranges}
            value={range}
            onValueChange={(value) => {
              if (value === "month" || value === "week") onRangeChange(value);
            }}
          >
            <SelectTrigger size="sm" aria-label="图表时间范围">
              <SelectValue />
            </SelectTrigger>
            <SelectContent portalContainer={overlay} alignItemWithTrigger={false}>
              <SelectGroup>
                {ranges.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="h-[200px] w-full">
          <AreaChart data={data} margin={{ left: 4, right: 4, top: 12, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-completed)" stopOpacity={0.12} />
                <stop offset="100%" stopColor="var(--color-completed)" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 5" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              minTickGap={28}
              tickMargin={12}
              tickFormatter={(value: string) => `${value.slice(3)}日`}
            />
            <ChartTooltip content={<ChartTooltipContent />} cursor={false} />
            <Area
              dataKey="created"
              type="monotone"
              stroke="var(--color-created)"
              strokeWidth={1.5}
              strokeDasharray="5 5"
              fill="transparent"
              isAnimationActive={false}
            />
            <Area
              dataKey="completed"
              type="monotone"
              stroke="var(--color-completed)"
              strokeWidth={1.8}
              fill={`url(#${gradientId})`}
              isAnimationActive={false}
            />
          </AreaChart>
        </ChartContainer>
        <div className="mt-5 flex items-center gap-5 text-xs text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="h-px w-4 bg-chart-1" />
            已完成
          </span>
          <span className="flex items-center gap-2">
            <span className="h-px w-4 bg-chart-2" />
            新增任务
          </span>
          <span className="ml-auto hidden sm:inline">10 月演示数据</span>
        </div>
      </CardContent>
    </Card>
  );
}
