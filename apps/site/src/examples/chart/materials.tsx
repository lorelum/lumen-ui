import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

const data = [
  { week: "一", orders: 18 },
  { week: "二", orders: 24 },
  { week: "三", orders: 20 },
];

const config = {
  orders: { label: "订单数", color: "var(--lumen-ink)" },
} satisfies ChartConfig;

export default function ChartMaterials() {
  return (
    <div className="@container w-full max-w-3xl">
      <div className="grid gap-4 @min-[29rem]:grid-cols-2 @min-[44rem]:grid-cols-3">
        {lumenPresets.map(({ id }) => (
          <div key={id} className="flex min-w-0 flex-col gap-2">
            <p className="m-0 text-sm font-medium">{id.charAt(0).toUpperCase() + id.slice(1)}</p>
            <Chart config={config} material={id} className="h-44 w-full">
              <BarChart data={data} margin={{ left: 4, right: 4, top: 8, bottom: 0 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 5" />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tickMargin={6} />
                <Bar dataKey="orders" fill="var(--color-orders)" radius={4} maxBarSize={36} />
              </BarChart>
            </Chart>
          </div>
        ))}
      </div>
    </div>
  );
}
