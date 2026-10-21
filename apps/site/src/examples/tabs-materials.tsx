import { Tabs, TabsList, TabsTrigger, TabsContent } from "@lorelum/lumen-ui/components/tabs";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {lumenPresets.map((preset) => (
        <Tabs key={preset.id} defaultValue="preview">
          <TabsList material={preset.id} aria-label={preset.id}>
            <TabsTrigger value="preview">
              {preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}
            </TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
          </TabsList>
          <TabsContent value="preview">预览</TabsContent>
          <TabsContent value="details">详细内容</TabsContent>
        </Tabs>
      ))}
    </div>
  );
}
