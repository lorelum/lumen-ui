import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Tabs } from "@lorelum/lumen-ui/components/tabs";
import { demos, type DemoKind } from "../../../../playground/src/app/model/demo";
import { AppearanceControls } from "../appearance/AppearanceControls";
import { ExampleFrame } from "./ExampleFrame";

export function ExampleShowcase() {
  const [demo, setDemo] = useState<DemoKind>("agent");
  return (
    <section id="example" aria-label="组件实装示例">
      <div className="mb-4 flex items-center justify-between gap-4">
        <Tabs
          value={demo}
          onValueChange={(value) => {
            if (value === "agent" || value === "dashboard") setDemo(value);
          }}
        >
          <Tabs.List aria-label="选择示例">
            <Tabs.Trigger value="agent">Agent 工作台</Tabs.Trigger>
            <Tabs.Trigger value="dashboard">Dashboard</Tabs.Trigger>
          </Tabs.List>
        </Tabs>
        <a
          className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground"
          href={demos[demo].href}
          target="_blank"
          rel="noreferrer"
          data-lumen-action=""
        >
          独立打开
          <ArrowUpRight size={14} />
        </a>
      </div>
      <div className="overflow-hidden rounded-[20px] border border-border shadow-md">
        <ExampleFrame key={demo} demo={demo} />
      </div>
      <AppearanceControls />
      <p className="text-xs leading-[1.8] text-muted-foreground">
        预览使用真实组件。调整外观会保留示例中的操作；切换示例会重新载入对应页面。
      </p>
    </section>
  );
}
