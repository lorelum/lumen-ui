import { Avatar } from "@lorelum/lumen-ui/components/avatar";

const materials = ["clear", "balanced", "smoked", "tinted"] as const;

export default function AvatarMaterials() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      {materials.map((material) => (
        <Avatar key={material} material={material}>
          <Avatar.Fallback>{material[0].toUpperCase()}</Avatar.Fallback>
        </Avatar>
      ))}
    </div>
  );
}
