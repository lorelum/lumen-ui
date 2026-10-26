import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Progress } from "@lorelum/lumen-ui/components/progress";

export default function IndeterminateProgress() {
  const [value, setValue] = useState<number | null>(null);

  return (
    <div className="flex w-md max-w-full flex-col gap-5">
      <div className="flex items-center gap-6">
        <Progress value={value}>
          <Progress.Label>任务进度</Progress.Label>
          <Progress.Value>
            {(formattedValue, rawValue) => (rawValue === null ? "处理中" : formattedValue)}
          </Progress.Value>
          <Progress.Track />
        </Progress>
        <Progress.Circular value={value} showValue aria-label="任务进度" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="glass"
          color="default"
          size="sm"
          disabled={value === null}
          onClick={() => setValue(null)}
        >
          显示不确定进度
        </Button>
        <Button size="sm" disabled={value === 60} onClick={() => setValue(60)}>
          显示 60%
        </Button>
      </div>
    </div>
  );
}
