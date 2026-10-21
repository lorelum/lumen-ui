import { AreaChart, Area, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@lorelum/lumen-ui/components/chart";
const data = [
  { day: "周一", tasks: 8 },
  { day: "周二", tasks: 12 },
  { day: "周三", tasks: 10 },
  { day: "周四", tasks: 18 },
  { day: "周五", tasks: 24 },
];
const config = { tasks: { label: "已完成任务", color: "var(--chart-1)" } } satisfies ChartConfig;
export default function ChartExample() {
  return (
    <ChartContainer config={config} className="h-56 w-full">
      <AreaChart data={data} margin={{ left: 12, right: 12, top: 12 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 5" />
        <XAxis dataKey="day" axisLine={false} tickLine={false} tickMargin={10} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Area
          dataKey="tasks"
          type="monotone"
          stroke="var(--color-tasks)"
          fill="var(--color-tasks)"
          fillOpacity={0.08}
          strokeWidth={2}
          isAnimationActive={false}
        />
      </AreaChart>
    </ChartContainer>
  );
}
