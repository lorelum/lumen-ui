import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";

const data = [
  { week: "第 1 周", visits: 320, signups: 42 },
  { week: "第 2 周", visits: 380, signups: 56 },
  { week: "第 3 周", visits: 350, signups: 49 },
  { week: "第 4 周", visits: 460, signups: 72 },
];

function VisitsMarker() {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M1 6h10" stroke="currentColor" strokeWidth={2} />
    </svg>
  );
}

function SignupsMarker() {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M1 6h10" stroke="currentColor" strokeWidth={1.5} strokeDasharray="3 2" />
    </svg>
  );
}

const config = {
  visits: { label: "访问量", icon: VisitsMarker },
  signups: { label: "注册数", icon: SignupsMarker },
} satisfies ChartConfig;

export default function ChartLine() {
  return (
    <div className="w-full max-w-2xl space-y-3">
      <p className="text-xs">第 1–4 周 · 访问量（次）/ 注册数（人）</p>
      <Chart config={config} className="h-60 w-full sm:h-70">
        <LineChart data={data} margin={{ left: 0, right: 0, top: 12 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 5" />
          <XAxis
            dataKey="week"
            axisLine={false}
            tickLine={false}
            tickMargin={10}
            padding={{ left: 24, right: 24 }}
            interval="preserveStartEnd"
            minTickGap={16}
          />
          <YAxis
            domain={[0, "auto"]}
            tickCount={4}
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            tickMargin={8}
            width={36}
          />
          <Chart.Tooltip itemSorter={(item) => (item.dataKey === "visits" ? 0 : 1)} />
          <Chart.Legend itemSorter={(item) => (item.dataKey === "visits" ? 0 : 1)} />
          <Line
            dataKey="visits"
            type="monotone"
            stroke="var(--color-visits)"
            strokeWidth={2}
            dot={false}
            unit="次"
          />
          <Line
            dataKey="signups"
            type="monotone"
            stroke="var(--color-signups)"
            strokeWidth={1.5}
            strokeDasharray="3 2"
            dot={false}
            unit="人"
          />
        </LineChart>
      </Chart>
    </div>
  );
}
