import type { ComponentProps } from "react";
import { cn } from "cn";
import { Tabs } from "@lorelum/lumen-ui/components/tabs";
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
      <Tabs.List variant="flat" aria-label="自定义 Indicator">
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
        <Tabs.Trigger value="members">Members</Tabs.Trigger>
        <Tabs.Indicator render={<SelectionFrame />} className="rounded-lg">
          <SelectionSurface />
        </Tabs.Indicator>
      </Tabs.List>
    </Tabs>
  );
}
