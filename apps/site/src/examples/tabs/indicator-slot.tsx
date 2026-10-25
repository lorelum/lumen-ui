import type { ComponentProps } from "react";
import { cn } from "cn";
import { Tabs, TabsList, TabsTrigger, TabsIndicator } from "@lorelum/lumen-ui/components/tabs";
import { useMaterial } from "@lorelum/lumen-ui/themes";
function SelectionFrame(props: ComponentProps<"span">) {
  return <span {...props} data-custom-indicator="" />;
}
function SelectionSurface() {
  const surface = useMaterial("balanced", { shadow: "none", interactive: false });
  return (
    <span {...surface} className={cn(surface.className, "absolute inset-0 rounded-[inherit]")} />
  );
}
export default function IndicatorSlot() {
  return (
    <Tabs defaultValue="overview">
      <TabsList variant="flat" aria-label="自定义 Indicator">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsIndicator render={<SelectionFrame />} className="rounded-lg">
          <SelectionSurface />
        </TabsIndicator>
      </TabsList>
    </Tabs>
  );
}
