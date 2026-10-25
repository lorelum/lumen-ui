import { Tabs, TabsList, TabsTrigger, TabsIndicator } from "@lorelum/lumen-ui/components/tabs";
export default function Motion() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      <Tabs defaultValue="clear">
        <TabsList aria-label="透明交互材质">
          <TabsTrigger value="clear">Clear</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsIndicator
            motionColor="success"
            motionMaterial={{ preset: "clear", transmission: 100, blur: 0, edgeTintStrength: 45 }}
          />
        </TabsList>
      </Tabs>
      <Tabs defaultValue="balanced">
        <TabsList aria-label="雾面交互材质">
          <TabsTrigger value="balanced">Balanced</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsIndicator motionColor="success" motionMaterial="balanced" />
        </TabsList>
      </Tabs>
    </div>
  );
}
