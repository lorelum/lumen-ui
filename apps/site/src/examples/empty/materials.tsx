import { Search } from "lucide-react";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@lorelum/lumen-ui";

type MediaOption = {
  label: string;
  material: "balanced" | "clear" | "smoked";
  color?: "primary";
};

const mediaOptions: MediaOption[] = [
  { label: "Primary · Balanced", material: "balanced", color: "primary" },
  { label: "Clear", material: "clear" },
  { label: "Smoked", material: "smoked" },
] as const;

export default function EmptyMaterials() {
  return (
    <div className="grid w-full max-w-2xl gap-2 sm:grid-cols-3">
      {mediaOptions.map(({ label, material, color }) => (
        <Empty key={label} size="sm">
          <EmptyHeader>
            <EmptyMedia variant="icon" material={material} color={color}>
              <Search />
            </EmptyMedia>
            <EmptyTitle>{label}</EmptyTitle>
            <EmptyDescription>仅媒体表面使用材质</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ))}
    </div>
  );
}
