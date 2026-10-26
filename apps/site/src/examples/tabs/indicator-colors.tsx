import { Tabs } from "@lorelum/lumen-ui/components/tabs";

export default function IndicatorColors() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      <Tabs defaultValue="overview">
        <Tabs.List color="primary" trackColor="default" aria-label="轨道与指示器颜色">
          <Tabs.Trigger value="overview">Primary</Tabs.Trigger>
          <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
          <Tabs.Indicator color="success" />
        </Tabs.List>
      </Tabs>
      <Tabs defaultValue="overview">
        <Tabs.List color="danger" trackColor="default" aria-label="跟随列表颜色">
          <Tabs.Trigger value="overview">Danger</Tabs.Trigger>
          <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
        </Tabs.List>
      </Tabs>
    </div>
  );
}
