import { Check } from "lucide-react";
import { CircularProgress } from "@lorelum/lumen-ui/components/progress";

export default function CircularProgressCustom() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <CircularProgress value={68} size="lg" thickness={3} showValue aria-label="细圆环" />
      <CircularProgress value={100} size="lg" thickness={8} aria-label="任务已完成">
        <Check aria-hidden="true" size={24} />
      </CircularProgress>
    </div>
  );
}
