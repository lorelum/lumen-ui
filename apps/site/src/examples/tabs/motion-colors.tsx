import { Tabs } from "@lorelum/lumen-ui/components/tabs";

export default function MotionColors() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      <Tabs defaultValue="success">
        <Tabs.List aria-label="Success 交互颜色">
          <Tabs.Trigger value="success">Success</Tabs.Trigger>
          <Tabs.Trigger value="details">Details</Tabs.Trigger>
          <Tabs.Indicator motionColor="success" />
        </Tabs.List>
      </Tabs>
      <Tabs defaultValue="warning">
        <Tabs.List aria-label="Warning 交互颜色">
          <Tabs.Trigger value="warning">Warning</Tabs.Trigger>
          <Tabs.Trigger value="details">Details</Tabs.Trigger>
          <Tabs.Indicator motionColor="warning" />
        </Tabs.List>
      </Tabs>
    </div>
  );
}
