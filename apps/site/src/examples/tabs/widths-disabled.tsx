import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
export default function WidthsDisabled() {
  return (
    <Tabs defaultValue="all">
      <TabsList aria-label="通知">
        <TabsTrigger value="all">全部</TabsTrigger>
        <TabsTrigger value="mentions">提及我的</TabsTrigger>
        <TabsTrigger value="archive" disabled>
          已归档
        </TabsTrigger>
        <TabsTrigger value="notifications">通知与提醒设置</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
