import { Tabs } from "@lorelum/lumen-ui/components/tabs";
import { useState } from "react";
export default function Controlled() {
  const [value, setValue] = useState<string | number | null>("day");
  return (
    <div className="flex flex-col gap-4">
      <Tabs value={value} onValueChange={setValue}>
        <Tabs.List aria-label="时间范围">
          <Tabs.Trigger value="day">Day</Tabs.Trigger>
          <Tabs.Trigger value="week">Week</Tabs.Trigger>
          <Tabs.Trigger value="month">Month</Tabs.Trigger>
        </Tabs.List>
      </Tabs>
      <output className="text-sm text-muted-foreground">选中值：{value}</output>
    </div>
  );
}
