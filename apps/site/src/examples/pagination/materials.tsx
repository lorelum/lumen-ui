import { Pagination } from "@lorelum/lumen-ui/components/pagination";

const materials = ["clear", "balanced", "panel", "smoked"] as const;

export default function PaginationMaterials() {
  return (
    <div className="grid gap-4">
      {materials.map((material) => (
        <div key={material} className="flex items-center gap-4">
          <span className="w-20 text-sm capitalize">{material}</span>
          <Pagination
            aria-label={`${material} 材质分页`}
            pageCount={8}
            defaultPage={4}
            material={material}
          />
        </div>
      ))}
    </div>
  );
}
