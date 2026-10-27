import { Status } from "@lorelum/lumen-ui/components/status";

export default function StatusColors() {
  return (
    <div className="flex flex-wrap gap-3">
      {(
        [
          ["default", "Default"],
          ["primary", "Primary"],
          ["success", "Success"],
          ["warning", "Warning"],
          ["danger", "Danger"],
          ["var(--chart-4)", "Custom"],
        ] as const
      ).map(([color, label]) => (
        <Status key={color} state="waiting" color={color}>
          <Status.Indicator />
          <Status.Label>{label}</Status.Label>
        </Status>
      ))}
    </div>
  );
}
