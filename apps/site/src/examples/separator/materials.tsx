import { Card } from "@lorelum/lumen-ui/components/card";
import { Separator } from "@lorelum/lumen-ui/components/separator";

const materials = ["panel", "balanced", "clear", "smoked"] as const;

export default function SeparatorMaterials() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {materials.map((material) => (
        <Card key={material} material={material} size="sm">
          <Card.Header>
            <Card.Title>{material[0].toUpperCase() + material.slice(1)}</Card.Title>
          </Card.Header>
          <Card.Content className="grid gap-4">
            <p className="text-sm">项目设置</p>
            <Separator />
            <p className="text-sm">通知偏好</p>
          </Card.Content>
        </Card>
      ))}
    </div>
  );
}
