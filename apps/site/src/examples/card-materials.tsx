import { Card, CardHeader, CardTitle } from "@lorelum/lumen-ui/components/card";
import { lumenPresets } from "@lorelum/lumen-ui/themes";

export default function Materials() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {lumenPresets.map((preset) => (
        <Card key={preset.id} material={preset.id}>
          <CardHeader>
            <CardTitle>{preset.id.charAt(0).toUpperCase() + preset.id.slice(1)}</CardTitle>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}
