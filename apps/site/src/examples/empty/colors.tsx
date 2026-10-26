import { Search } from "lucide-react";
import { Empty } from "@lorelum/lumen-ui/components/empty";

const colors = ["primary", "success", "danger"] as const;

export default function EmptyColors() {
  return (
    <div className="grid w-full max-w-2xl gap-2 sm:grid-cols-3">
      {colors.map((color) => (
        <Empty key={color} size="sm">
          <Empty.Header>
            <Empty.Media variant="icon" color={color}>
              <Search />
            </Empty.Media>
            <Empty.Title>{color[0].toUpperCase() + color.slice(1)}</Empty.Title>
            <Empty.Description>默认 Glass 媒体材质</Empty.Description>
          </Empty.Header>
        </Empty>
      ))}
    </div>
  );
}
