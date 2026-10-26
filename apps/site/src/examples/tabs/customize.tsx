import { Tabs } from "@lorelum/lumen-ui/components/tabs";
export default function Customize() {
  return (
    <Tabs defaultValue="overview">
      <Tabs.List variant="default" trackVariant="flat" aria-label="自定义表面组合">
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
        <Tabs.Trigger value="members">Members</Tabs.Trigger>
        <Tabs.Indicator variant="solid" motionVariant="clear" />
      </Tabs.List>
    </Tabs>
  );
}
