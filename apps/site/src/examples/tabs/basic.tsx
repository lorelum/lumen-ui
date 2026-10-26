import { Tabs } from "@lorelum/lumen-ui/components/tabs";
export default function Basic() {
  return (
    <Tabs defaultValue="overview">
      <Tabs.List aria-label="项目">
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
        <Tabs.Trigger value="members">Members</Tabs.Trigger>
      </Tabs.List>
    </Tabs>
  );
}
