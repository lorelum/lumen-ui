import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";

const data = [
  { month: "一月", newUsers: 120, returningUsers: 84, paidUsers: 32 },
  { month: "二月", newUsers: 148, returningUsers: 96, paidUsers: 41 },
  { month: "三月", newUsers: 132, returningUsers: 112, paidUsers: 47 },
  { month: "四月", newUsers: 176, returningUsers: 124, paidUsers: 58 },
];

const config = {
  newUsers: { label: "新增用户" },
  returningUsers: { label: "回访用户", color: "var(--chart-4)" },
  paidUsers: {
    label: "付费用户",
    theme: { light: "var(--brand-600)", dark: "var(--brand-300)" },
  },
} satisfies ChartConfig;

export default function ChartColors() {
  return (
    <div className="w-full max-w-2xl">
      <Chart config={config} className="h-64 w-full">
        <BarChart data={data} margin={{ left: 12, right: 12, top: 12 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 5" />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={10} />
          <Chart.Tooltip />
          <Chart.Legend />
          <Bar dataKey="newUsers" fill="var(--color-newUsers)" radius={3} />
          <Bar dataKey="returningUsers" fill="var(--color-returningUsers)" radius={3} />
          <Bar dataKey="paidUsers" fill="var(--color-paidUsers)" radius={3} />
        </BarChart>
      </Chart>
    </div>
  );
}
