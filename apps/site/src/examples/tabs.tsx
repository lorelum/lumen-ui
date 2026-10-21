import { Tabs, TabsList, TabsTrigger, TabsContent } from "@lorelum/lumen-ui/components/tabs";
export default function TabsExample() {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList aria-label="项目信息">
        <TabsTrigger value="overview">概览</TabsTrigger>
        <TabsTrigger value="activity">动态</TabsTrigger>
        <TabsTrigger value="settings" disabled>
          设置
        </TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p className="py-5">项目概览与进度信息。</p>
      </TabsContent>
      <TabsContent value="activity">
        <p className="py-5">团队成员的最近更新。</p>
      </TabsContent>
    </Tabs>
  );
}
