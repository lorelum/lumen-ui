import { Badge } from "@lorelum/lumen-ui/components/badge";

const materials = ["clear", "balanced", "tinted", "smoked"] as const;

export default function BadgeMaterials() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {materials.map((material) => (
        <Badge key={material} material={material}>
          {material[0].toUpperCase() + material.slice(1)}
        </Badge>
      ))}
    </div>
  );
}
