import { Progress } from "@lorelum/lumen-ui/components/progress";

const speeds = [
  { value: 0.5, label: "Slow · 0.5×" },
  { value: 1, label: "Default · 1×" },
  { value: 2, label: "Fast · 2×" },
];

export default function ProgressSpeed() {
  return (
    <div className="flex w-md max-w-full flex-col gap-5">
      {speeds.map(({ value, label }) => (
        <div key={value} className="flex items-center gap-6">
          <Progress value={null} speed={value}>
            <Progress.Label>{label}</Progress.Label>
            <Progress.Track />
          </Progress>
          <Progress.Circular value={null} speed={value} aria-label={label} />
        </div>
      ))}
    </div>
  );
}
