import { Tabs, TabsList, TabsTrigger, TabsIndicator } from "@lorelum/lumen-ui/components/tabs";
export default function Overflow() {
  return (
    <div className="flex flex-col items-start gap-8">
      {[false, true].map((allowOverflow) => (
        <Tabs key={String(allowOverflow)} defaultValue="all">
          <TabsList aria-label={allowOverflow ? "允许超出" : "保持内部"}>
            <TabsTrigger value="all">{allowOverflow ? "Overflow" : "Inside"}</TabsTrigger>
            <TabsTrigger value="mentions">提及我的</TabsTrigger>
            <TabsTrigger value="notifications">通知与提醒设置</TabsTrigger>
            <TabsIndicator allowOverflow={allowOverflow} />
          </TabsList>
        </Tabs>
      ))}
    </div>
  );
}
