import { useId } from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { TrendingUp } from "lucide-react";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";
import { Select } from "@lorelum/lumen-ui/components/select";
import { activity } from "../../model/demo-data";
import type { DateRange } from "../../model/project";

const config = {
  completed: { label: "交付数量", color: "var(--chart-1)" },
} satisfies ChartConfig;

const ranges = [
  { value: "month", label: "近 30 天" },
  { value: "week", label: "近 7 天" },
];

export function VelocityBarChart({
  range,
  onRangeChange,
  overlay,
}: {
  range: DateRange;
  onRangeChange: (range: DateRange) => void;
  overlay: HTMLElement | null;
}) {
  const barGradientId = useId().replaceAll(":", "");
  const data = range === "week" ? activity.slice(-7) : activity.slice(-12);
  const total = data.reduce((sum, d) => sum + d.completed, 0);
  const avg = Math.round(total / data.length);

  return (
    <Card className="min-w-0 rounded-2xl border border-border/60 bg-card/90 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <Card.Header className="pb-2">
        <Card.Title className="text-[15px] font-semibold tracking-tight">交付速率</Card.Title>
        <Card.Action>
          <Select
            items={ranges}
            value={range}
            onValueChange={(value) => {
              if (value === "month" || value === "week") onRangeChange(value);
            }}
          >
            <Select.Trigger size="sm" aria-label="交付统计范围">
              <Select.Value />
            </Select.Trigger>
            <Select.Content portalContainer={overlay} alignItemWithTrigger={false}>
              <Select.Group>
                {ranges.map((item) => (
                  <Select.Item key={item.value} value={item.value}>
                    {item.label}
                  </Select.Item>
                ))}
              </Select.Group>
            </Select.Content>
          </Select>
        </Card.Action>
      </Card.Header>
      <Card.Content className="pt-1">
        <div className="mb-4 flex flex-wrap items-center gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-semibold tracking-[-0.03em] tabular-nums">{total}</span>
              <Badge variant="flat" size="sm" color="success" className="font-mono text-[10px]">
                <TrendingUp className="size-2.5" aria-hidden="true" />
                +6.4%
              </Badge>
            </div>
            <p className="mt-0.5 text-[11px] text-muted-foreground">周期累计交付</p>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-semibold tracking-[-0.03em] tabular-nums">{avg}</span>
              <Badge variant="flat" size="sm" color="success" className="font-mono text-[10px]">
                <TrendingUp className="size-2.5" aria-hidden="true" />
                +3.1%
              </Badge>
            </div>
            <p className="mt-0.5 text-[11px] text-muted-foreground">单日均值</p>
          </div>
        </div>

        <Chart config={config} className="h-[192px] w-full">
          <BarChart
            data={data}
            margin={{ left: 0, right: 0, top: 6, bottom: 0 }}
            barCategoryGap="28%"
          >
            <defs>
              <linearGradient id={barGradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.85} />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.18} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 5" opacity={0.5} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value: string) => value.slice(3)}
            />
            <Chart.Tooltip cursor={{ fill: "var(--accent)", radius: 8 }} />
            <Bar
              dataKey="completed"
              fill={`url(#${barGradientId})`}
              radius={[8, 8, 8, 8]}
              maxBarSize={18}
              isAnimationActive={false}
            />
          </BarChart>
        </Chart>
      </Card.Content>
    </Card>
  );
}
