import { Status } from "@lorelum/lumen-ui/components/status";

export default function StatusSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {(
        [
          ["sm", "Small"],
          ["default", "Default"],
          ["lg", "Large"],
        ] as const
      ).map(([size, label]) => (
        <Status key={size} state="running" size={size}>
          <Status.Indicator />
          <Status.Label>{label}</Status.Label>
        </Status>
      ))}
    </div>
  );
}
