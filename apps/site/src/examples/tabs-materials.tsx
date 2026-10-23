import { Tabs, TabsList, TabsTrigger, TabsContent } from "@lorelum/lumen-ui/components/tabs";

export default function Materials() {
  return (
    <Tabs defaultValue="overview">
      <TabsList material="clear" aria-label="项目信息">
        <TabsTrigger value="overview">概览</TabsTrigger>
        <TabsTrigger value="members">成员</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">项目概览</TabsContent>
      <TabsContent value="members">项目成员</TabsContent>
    </Tabs>
  );
}
