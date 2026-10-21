import { AreaChart, Area } from "recharts";
import { ChartContainer } from "@lorelum/lumen-ui/components/chart";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="grid w-full gap-6 sm:grid-cols-2">
      {lumenPresets.map((preset) => (
        <div key={preset.id} className="flex flex-col gap-2">
          <span>{preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}</span>
          <ChartContainer
            material={preset.id}
            config={{ value: { label: "数值", color: "currentColor" } }}
            className="h-32 w-full"
          >
            <AreaChart
              data={[{ value: 3 }, { value: 8 }, { value: 5 }, { value: 12 }]}
              margin={{ top: 12, right: 12, bottom: 12, left: 12 }}
            >
              <Area
                dataKey="value"
                stroke="currentColor"
                fill="currentColor"
                fillOpacity={0.15}
                isAnimationActive={false}
              />
            </AreaChart>
          </ChartContainer>
        </div>
      ))}
    </div>
  );
}
