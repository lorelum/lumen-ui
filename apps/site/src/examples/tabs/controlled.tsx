import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
import { useState } from "react";
export default function Controlled() {
  const [value, setValue] = useState<string | number | null>("day");
  return (
    <div className="flex flex-col gap-4">
      <Tabs value={value} onValueChange={setValue}>
        <TabsList aria-label="时间范围">
          <TabsTrigger value="day">Day</TabsTrigger>
          <TabsTrigger value="week">Week</TabsTrigger>
          <TabsTrigger value="month">Month</TabsTrigger>
        </TabsList>
      </Tabs>
      <output className="text-sm text-muted-foreground">选中值：{value}</output>
    </div>
  );
}
