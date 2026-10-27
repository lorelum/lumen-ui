import { Status } from "@lorelum/lumen-ui/components/status";

export default function StatusVariants() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["glass", "flat", "clear"] as const).map((variant) => (
        <Status key={variant} state="completed" variant={variant}>
          <Status.Indicator />
          <Status.Label>{variant[0].toUpperCase() + variant.slice(1)}</Status.Label>
        </Status>
      ))}
    </div>
  );
}
