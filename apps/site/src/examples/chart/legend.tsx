import { useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";

const data = [
  { month: "一月", desktop: 186, mobile: 124 },
  { month: "二月", desktop: 204, mobile: 158 },
  { month: "三月", desktop: 172, mobile: 146 },
  { month: "四月", desktop: 238, mobile: 193 },
];

function BarMarker() {
  return (
    <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <rect x={2} y={2} width={8} height={8} rx={1} />
    </svg>
  );
}

const config = {
  desktop: { label: "桌面端", icon: BarMarker },
  mobile: { label: "移动端", icon: BarMarker },
} satisfies ChartConfig;

export default function ChartInteractiveLegend() {
  const [hiddenKeys, setHiddenKeys] = useState<string[]>([]);

  function toggleSeries(dataKey: string) {
    setHiddenKeys((current) =>
      current.includes(dataKey) ? current.filter((key) => key !== dataKey) : [...current, dataKey],
    );
  }

  return (
    <div className="w-full max-w-2xl">
      <Chart config={config} className="h-64 w-full">
        <BarChart data={data} margin={{ left: 12, right: 12, top: 12 }}>
          <CartesianGrid vertical={false} strokeDasharray="3 5" />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={10} />
          <Chart.Tooltip itemSorter={(item) => (item.dataKey === "desktop" ? 0 : 1)} />
          <Chart.Legend
            itemSorter={(item) => (item.dataKey === "desktop" ? 0 : 1)}
            content={<Chart.LegendContent onItemClick={toggleSeries} hiddenKeys={hiddenKeys} />}
          />
          <Bar
            dataKey="desktop"
            hide={hiddenKeys.includes("desktop")}
            fill="var(--color-desktop)"
            radius={3}
          />
          <Bar
            dataKey="mobile"
            hide={hiddenKeys.includes("mobile")}
            fill="var(--color-mobile)"
            radius={3}
          />
        </BarChart>
      </Chart>
    </div>
  );
}
