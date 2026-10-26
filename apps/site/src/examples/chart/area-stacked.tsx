import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";

const data = [
  { month: "一月", web: 84, mobile: 52 },
  { month: "二月", web: 98, mobile: 64 },
  { month: "三月", web: 92, mobile: 78 },
  { month: "四月", web: 126, mobile: 88 },
  { month: "五月", web: 142, mobile: 104 },
];

const config = {
  web: { label: "网页端" },
  mobile: { label: "移动端" },
} satisfies ChartConfig;

export default function ChartStackedArea() {
  return (
    <div className="w-full max-w-2xl">
      <Chart config={config} className="h-56 w-full">
        <AreaChart data={data} margin={{ left: 12, right: 12, top: 12 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 5" />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={10} />
          <Chart.Tooltip />
          <Area
            dataKey="web"
            type="monotone"
            stackId="visits"
            stroke="var(--color-web)"
            fill="var(--color-web)"
            fillOpacity={0.22}
          />
          <Area
            dataKey="mobile"
            type="monotone"
            stackId="visits"
            stroke="var(--color-mobile)"
            fill="var(--color-mobile)"
            fillOpacity={0.22}
          />
        </AreaChart>
      </Chart>
    </div>
  );
}
