import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";

const data = [
  { day: "周一", orders: 18 },
  { day: "周二", orders: 26 },
  { day: "周三", orders: 21 },
  { day: "周四", orders: 34 },
  { day: "周五", orders: 29 },
];

const config = {
  orders: { label: "订单数" },
} satisfies ChartConfig;

export default function ChartBasic() {
  return (
    <div className="w-full max-w-2xl">
      <Chart config={config} className="h-56 w-full">
        <BarChart data={data} margin={{ left: 0, right: 12, top: 12 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 5" />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tickMargin={10}
            interval="preserveStartEnd"
            minTickGap={8}
          />
          <YAxis
            domain={[0, "auto"]}
            tickCount={4}
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            tickMargin={8}
            width={40}
            unit="单"
          />
          <Chart.Tooltip />
          <Bar dataKey="orders" fill="var(--color-orders)" radius={4} maxBarSize={40} unit="单" />
        </BarChart>
      </Chart>
    </div>
  );
}
