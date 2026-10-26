import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";

const data = [
  { day: "周一", resolved: 16 },
  { day: "周二", resolved: 22 },
  { day: "周三", resolved: 19 },
  { day: "周四", resolved: 28 },
  { day: "周五", resolved: 24 },
];

const config = {
  resolved: { label: "已处理工单" },
} satisfies ChartConfig;

export default function ChartTooltipFormat() {
  return (
    <div className="w-full max-w-2xl">
      <Chart config={config} className="h-56 w-full">
        <BarChart data={data} margin={{ left: 12, right: 12, top: 12 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 5" />
          <XAxis dataKey="day" axisLine={false} tickLine={false} tickMargin={10} />
          <Chart.Tooltip
            content={
              <Chart.TooltipContent
                indicator="line"
                material="balanced"
                formatter={(value) => [`${value} 单`, "处理量"]}
                labelFormatter={(label) => `${label} · 每日处理量`}
              />
            }
          />
          <Bar dataKey="resolved" fill="var(--color-resolved)" radius={4} />
        </BarChart>
      </Chart>
    </div>
  );
}
