import { Tabs } from "@lorelum/lumen-ui/components/tabs";

export default function Disabled() {
  return (
    <Tabs defaultValue="overview">
      <Tabs.List aria-label="设置">
        <Tabs.Trigger value="overview">概览</Tabs.Trigger>
        <Tabs.Trigger value="members" disabled>
          成员管理
        </Tabs.Trigger>
        <Tabs.Trigger value="billing">账单</Tabs.Trigger>
      </Tabs.List>
    </Tabs>
  );
}
