import { Card, CardContent, CardHeader, CardTitle } from "@lorelum/lumen-ui/components/card";
import { Separator } from "@lorelum/lumen-ui/components/separator";

const materials = ["panel", "balanced", "clear", "smoked"] as const;

export default function SeparatorMaterials() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {materials.map((material) => (
        <Card key={material} material={material} size="sm">
          <CardHeader>
            <CardTitle>{material[0].toUpperCase() + material.slice(1)}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <p className="text-sm">项目设置</p>
            <Separator />
            <p className="text-sm">通知偏好</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
