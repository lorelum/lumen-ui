import {
  CircularProgress,
  Progress,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@lorelum/lumen-ui/components/progress";

const sizes = [
  { value: "sm", label: "Small" },
  { value: "default", label: "Default" },
  { value: "lg", label: "Large" },
] as const;

export default function ProgressSizes() {
  return (
    <div className="flex w-md max-w-full flex-col gap-5">
      {sizes.map(({ value, label }) => (
        <div key={value} className="flex items-center gap-6">
          <Progress value={60} size={value}>
            <ProgressLabel>{label}</ProgressLabel>
            <ProgressValue />
            <ProgressTrack />
          </Progress>
          <CircularProgress value={60} size={value} showValue aria-label={`${label} progress`} />
        </div>
      ))}
    </div>
  );
}
