import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
export default function Basic() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="项目">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
