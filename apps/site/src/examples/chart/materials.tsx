import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";

const data = [
  { week: "一", orders: 18 },
  { week: "二", orders: 24 },
  { week: "三", orders: 20 },
];

const config = {
  orders: { label: "订单数" },
} satisfies ChartConfig;

const materials = [
  { label: "Panel", material: "panel" },
  { label: "Balanced", material: "balanced" },
  { label: "Smoked", material: "smoked" },
] as const;

export default function ChartMaterials() {
  return (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
      {materials.map(({ label, material }) => (
        <div key={material} className="flex min-w-0 flex-col gap-2">
          <p className="m-0 text-sm font-medium">{label}</p>
          <Chart config={config} material={material} className="h-40 w-full">
            <BarChart data={data} margin={{ left: 4, right: 4, top: 8, bottom: 0 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 5" />
              <XAxis dataKey="week" axisLine={false} tickLine={false} tickMargin={6} />
              <Bar dataKey="orders" fill="var(--color-orders)" radius={3} />
            </BarChart>
          </Chart>
        </div>
      ))}
    </div>
  );
}
