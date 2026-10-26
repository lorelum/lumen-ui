import { Tabs } from "@lorelum/lumen-ui/components/tabs";

export default function Widths() {
  return (
    <Tabs defaultValue="all">
      <Tabs.List aria-label="通知">
        <Tabs.Trigger value="all">全部</Tabs.Trigger>
        <Tabs.Trigger value="mentions">提及我的</Tabs.Trigger>
        <Tabs.Trigger value="notifications">通知与提醒设置</Tabs.Trigger>
      </Tabs.List>
    </Tabs>
  );
}
