import {
  CircularProgress,
  Progress,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@lorelum/lumen-ui/components/progress";

const colors = [
  { value: "primary", label: "Primary" },
  { value: "success", label: "Success" },
  { value: "danger", label: "Danger" },
  { value: "var(--chart-3)", label: "CSS Variable" },
] as const;

export default function ProgressColors() {
  return (
    <div className="flex w-md max-w-full flex-col gap-5">
      {colors.map(({ value, label }) => (
        <div key={value} className="flex items-center gap-6">
          <Progress value={68} color={value}>
            <ProgressLabel>{label}</ProgressLabel>
            <ProgressValue />
            <ProgressTrack />
          </Progress>
          <CircularProgress value={68} color={value} showValue aria-label={`${label} progress`} />
        </div>
      ))}
    </div>
  );
}
