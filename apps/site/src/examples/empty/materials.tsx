import { Search } from "lucide-react";
import { Empty } from "@lorelum/lumen-ui/components/empty";

const materials = ["balanced", "clear", "smoked"] as const;

export default function EmptyMaterials() {
  return (
    <div className="grid w-full max-w-2xl gap-2 sm:grid-cols-3">
      {materials.map((material) => (
        <Empty key={material} size="sm">
          <Empty.Header>
            <Empty.Media variant="icon" material={material}>
              <Search />
            </Empty.Media>
            <Empty.Title>{material[0].toUpperCase() + material.slice(1)}</Empty.Title>
            <Empty.Description>仅媒体表面使用材质</Empty.Description>
          </Empty.Header>
        </Empty>
      ))}
    </div>
  );
}
