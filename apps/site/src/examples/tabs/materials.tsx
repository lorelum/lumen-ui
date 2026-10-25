import { Tabs, TabsList, TabsTrigger, TabsIndicator } from "@lorelum/lumen-ui/components/tabs";
export default function Materials() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      <Tabs defaultValue="balanced">
        <TabsList material="clear" aria-label="独立材质">
          <TabsTrigger value="balanced">Balanced</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsIndicator material="balanced" />
        </TabsList>
      </Tabs>
      <Tabs defaultValue="smoked">
        <TabsList variant="line" aria-label="下划线材质">
          <TabsTrigger value="smoked">Smoked</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsIndicator material="smoked" />
        </TabsList>
      </Tabs>
    </div>
  );
}
