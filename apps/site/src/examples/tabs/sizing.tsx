import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
export default function Sizing() {
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <Tabs defaultValue="all" className="w-full max-w-lg">
        <TabsList sizing="equal" aria-label="等宽标签" className="w-full">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="mentions">Mentions</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
