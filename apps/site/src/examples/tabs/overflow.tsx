import { Tabs } from "@lorelum/lumen-ui/components/tabs";
export default function Overflow() {
  return (
    <div className="flex flex-col items-start gap-8">
      {[false, true].map((allowOverflow) => (
        <Tabs key={String(allowOverflow)} defaultValue="all">
          <Tabs.List aria-label={allowOverflow ? "允许超出" : "保持内部"}>
            <Tabs.Trigger value="all">{allowOverflow ? "Overflow" : "Inside"}</Tabs.Trigger>
            <Tabs.Trigger value="mentions">提及我的</Tabs.Trigger>
            <Tabs.Trigger value="notifications">通知与提醒设置</Tabs.Trigger>
            <Tabs.Indicator allowOverflow={allowOverflow} />
          </Tabs.List>
        </Tabs>
      ))}
    </div>
  );
}
