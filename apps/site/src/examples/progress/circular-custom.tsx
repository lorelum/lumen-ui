import { Check } from "lucide-react";
import { Progress } from "@lorelum/lumen-ui/components/progress";

export default function CircularProgressCustom() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <Progress.Circular value={68} size="lg" thickness={3} showValue aria-label="细圆环" />
      <Progress.Circular value={100} size="lg" thickness={8} aria-label="任务已完成">
        <Check aria-hidden="true" size={24} />
      </Progress.Circular>
    </div>
  );
}
