import { Status } from "@lorelum/lumen-ui/components/status";

export default function StatusMaterials() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["balanced", "clear"] as const).map((material) => (
        <Status key={material} state="completed" material={material}>
          <Status.Indicator />
          <Status.Label>{material[0].toUpperCase() + material.slice(1)}</Status.Label>
        </Status>
      ))}
    </div>
  );
}
