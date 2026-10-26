import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";

const data = [
  { day: "周一", tasks: 8 },
  { day: "周二", tasks: 12 },
  { day: "周三", tasks: 10 },
  { day: "周四", tasks: 18 },
];

const config = {
  tasks: { label: "已完成任务", color: "var(--chart-1)" },
} satisfies ChartConfig;

export default function ChartLegendExample() {
  return (
    <Chart config={config} className="h-56 w-full">
      <BarChart data={data} margin={{ left: 12, right: 12, top: 12 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 5" />
        <XAxis dataKey="day" axisLine={false} tickLine={false} tickMargin={10} />
        <Chart.Legend content={<Chart.LegendContent />} />
        <Bar dataKey="tasks" fill="var(--color-tasks)" radius={4} />
      </BarChart>
    </Chart>
  );
}
