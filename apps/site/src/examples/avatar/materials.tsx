import { Avatar, AvatarFallback } from "@lorelum/lumen-ui/components/avatar";

const materials = ["clear", "balanced", "smoked", "tinted"] as const;

export default function AvatarMaterials() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      {materials.map((material) => (
        <Avatar key={material} material={material}>
          <AvatarFallback>{material[0].toUpperCase()}</AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}
