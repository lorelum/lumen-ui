import { Search } from "lucide-react";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Empty } from "@lorelum/lumen-ui/components/empty";

const colors = ["default", "primary", "success", "danger"] as const;

export default function EmptyColors() {
  return (
    <Card
      material={{ preset: "panel", transmission: 0 }}
      className="grid w-full max-w-2xl gap-2 sm:grid-cols-2"
    >
      {colors.map((color) => (
        <Empty key={color} size="sm">
          <Empty.Header>
            <Empty.Media variant="icon" color={color}>
              <Search aria-hidden="true" />
            </Empty.Media>
            <Empty.Title>{color[0].toUpperCase() + color.slice(1)}</Empty.Title>
            <Empty.Description>默认 Glass 媒体材质</Empty.Description>
          </Empty.Header>
        </Empty>
      ))}
    </Card>
  );
}
