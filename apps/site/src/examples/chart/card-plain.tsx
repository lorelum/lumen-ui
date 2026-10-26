import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";

const data = [
  { month: "一月", revenue: 24 },
  { month: "二月", revenue: 31 },
  { month: "三月", revenue: 28 },
  { month: "四月", revenue: 42 },
];

const config = {
  revenue: { label: "营收（万元）" },
} satisfies ChartConfig;

export default function ChartCardPlain() {
  return (
    <Card className="w-full max-w-2xl">
      <Card.Header>
        <Card.Title>月度营收</Card.Title>
        <Card.Description>今年前四个月</Card.Description>
      </Card.Header>
      <Card.Content>
        <Chart config={config} variant="plain" className="h-56 w-full">
          <BarChart data={data} margin={{ left: 12, right: 12, top: 12 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 5" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={10} />
            <Chart.Tooltip />
            <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
          </BarChart>
        </Chart>
      </Card.Content>
    </Card>
  );
}
