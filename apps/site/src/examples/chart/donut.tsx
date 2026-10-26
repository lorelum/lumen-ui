import { Cell, Pie, PieChart } from "recharts";
import { Chart, type ChartConfig } from "@lorelum/lumen-ui/components/chart";

const data = [
  { channel: "direct", visits: 460 },
  { channel: "search", visits: 310 },
  { channel: "referral", visits: 190 },
];

const config = {
  direct: { label: "直接访问" },
  search: { label: "搜索引擎" },
  referral: { label: "外部推荐" },
} satisfies ChartConfig;

export default function ChartDonut() {
  return (
    <div className="w-full max-w-md">
      <Chart config={config} className="h-72 w-full">
        <PieChart>
          <Chart.Tooltip content={<Chart.TooltipContent hideLabel />} />
          <Chart.Legend />
          <Pie
            data={data}
            dataKey="visits"
            nameKey="channel"
            innerRadius={58}
            outerRadius={92}
            paddingAngle={3}
          >
            <Cell fill="var(--color-direct)" />
            <Cell fill="var(--color-search)" />
            <Cell fill="var(--color-referral)" />
          </Pie>
        </PieChart>
      </Chart>
    </div>
  );
}
