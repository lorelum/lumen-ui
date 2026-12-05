import { useId } from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";
import { activity } from "../../model/demo-data";
import type { DateRange } from "../../model/project";

const config = {
  completed: { label: "已完成", color: "var(--chart-1)" },
  created: { label: "新增需求", color: "var(--chart-2)" },
} satisfies ChartConfig;

export function ActivityChart({ range }: { range: DateRange }) {
  const gradientId = useId().replaceAll(":", "");
  const data = range === "week" ? activity.slice(-7) : activity;
  const totalCreated = data.reduce((sum, item) => sum + item.created, 0);

  return (
    <Card className="min-w-0 rounded-2xl border border-border/60 bg-card/90 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <Card.Header className="pb-2">
        <Card.Title className="text-[15px] font-semibold tracking-tight">任务流入与闭环</Card.Title>
        <Card.Action>
          <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-chart-1" />
              已完成
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-chart-2" />
              新增需求
            </span>
          </div>
        </Card.Action>
      </Card.Header>
      <Card.Content className="pt-1">
        <div className="mb-4">
          <div className="text-xl font-semibold tracking-[-0.03em] tabular-nums">
            {totalCreated.toLocaleString()}
          </div>
          <p className="mt-0.5 text-[11px] text-muted-foreground">周期新增工单总量</p>
        </div>

        <Chart config={config} className="h-[192px] w-full">
          <AreaChart data={data} margin={{ left: 2, right: 2, top: 8, bottom: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-completed)" stopOpacity={0.18} />
                <stop offset="100%" stopColor="var(--color-completed)" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 5" opacity={0.5} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              minTickGap={24}
              tickMargin={8}
              tickFormatter={(value: string) => value.slice(3)}
            />
            <Chart.Tooltip cursor={false} />
            <Area
              dataKey="created"
              type="monotone"
              stroke="var(--color-created)"
              strokeWidth={1.6}
              fill="transparent"
              isAnimationActive={false}
            />
            <Area
              dataKey="completed"
              type="monotone"
              stroke="var(--color-completed)"
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              isAnimationActive={false}
            />
          </AreaChart>
        </Chart>
      </Card.Content>
    </Card>
  );
}
