import { Tabs, TabsList, TabsTrigger, TabsIndicator } from "@lorelum/lumen-ui/components/tabs";
export default function Customize() {
  return (
    <Tabs defaultValue="overview">
      <TabsList variant="default" trackVariant="flat" aria-label="自定义表面组合">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsIndicator variant="solid" motionVariant="clear" />
      </TabsList>
    </Tabs>
  );
}
