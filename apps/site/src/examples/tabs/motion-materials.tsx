import { Tabs } from "@lorelum/lumen-ui/components/tabs";

export default function MotionMaterials() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      <Tabs defaultValue="clear">
        <Tabs.List aria-label="Clear 交互材质">
          <Tabs.Trigger value="clear">Clear</Tabs.Trigger>
          <Tabs.Trigger value="details">Details</Tabs.Trigger>
          <Tabs.Indicator motionMaterial="clear" />
        </Tabs.List>
      </Tabs>
      <Tabs defaultValue="balanced">
        <Tabs.List aria-label="Balanced 交互材质">
          <Tabs.Trigger value="balanced">Balanced</Tabs.Trigger>
          <Tabs.Trigger value="details">Details</Tabs.Trigger>
          <Tabs.Indicator motionMaterial="balanced" />
        </Tabs.List>
      </Tabs>
    </div>
  );
}
