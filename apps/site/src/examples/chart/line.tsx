import { CartesianGrid, Line, LineChart, XAxis } from "recharts";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";

const data = [
  { week: "第 1 周", visits: 320, signups: 42 },
  { week: "第 2 周", visits: 380, signups: 56 },
  { week: "第 3 周", visits: 350, signups: 49 },
  { week: "第 4 周", visits: 460, signups: 72 },
];

const config = {
  visits: { label: "访问量" },
  signups: { label: "注册数" },
} satisfies ChartConfig;

export default function ChartLine() {
  return (
    <div className="w-full max-w-2xl">
      <Chart config={config} className="h-56 w-full">
        <LineChart data={data} margin={{ left: 12, right: 12, top: 12 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 5" />
          <XAxis dataKey="week" axisLine={false} tickLine={false} tickMargin={10} />
          <Chart.Tooltip />
          <Chart.Legend />
          <Line
            dataKey="visits"
            type="monotone"
            stroke="var(--color-visits)"
            strokeWidth={2}
            dot={false}
          />
          <Line
            dataKey="signups"
            type="monotone"
            stroke="var(--color-signups)"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </Chart>
    </div>
  );
}
