import { Tabs } from "@lorelum/lumen-ui/components/tabs";
export default function Sizing() {
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <Tabs defaultValue="all" className="w-full max-w-lg">
        <Tabs.List sizing="equal" aria-label="等宽标签" className="w-full">
          <Tabs.Trigger value="all">All</Tabs.Trigger>
          <Tabs.Trigger value="mentions">Mentions</Tabs.Trigger>
          <Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
        </Tabs.List>
      </Tabs>
    </div>
  );
}
