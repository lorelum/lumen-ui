import { Progress } from "@lorelum/lumen-ui/components/progress";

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
            <Progress.Label>{label}</Progress.Label>
            <Progress.Value />
            <Progress.Track />
          </Progress>
          <Progress.Circular value={60} size={value} showValue aria-label={`${label} progress`} />
        </div>
      ))}
    </div>
  );
}
