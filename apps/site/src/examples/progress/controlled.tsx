import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  CircularProgress,
  Progress,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@lorelum/lumen-ui/components/progress";

export default function ControlledProgress() {
  const [value, setValue] = useState(40);

  return (
    <div className="flex w-md max-w-full flex-col gap-5">
      <div className="flex items-center gap-6">
        <Progress value={value}>
          <ProgressLabel>导入记录</ProgressLabel>
          <ProgressValue />
          <ProgressTrack />
        </Progress>
        <CircularProgress value={value} showValue aria-label="任务进度" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="glass"
          color="default"
          size="sm"
          disabled={value === 0}
          onClick={() => setValue((current) => Math.max(0, current - 10))}
        >
          减 10
        </Button>
        <Button
          size="sm"
          disabled={value === 100}
          onClick={() => setValue((current) => Math.min(100, current + 10))}
        >
          加 10
        </Button>
        <Button
          variant="glass"
          color="default"
          size="sm"
          disabled={value === 0}
          onClick={() => setValue(0)}
        >
          设为 0
        </Button>
        <Button
          variant="glass"
          color="default"
          size="sm"
          disabled={value === 100}
          onClick={() => setValue(100)}
        >
          完成
        </Button>
        <Button variant="glass" color="default" size="sm" onClick={() => setValue(40)}>
          重置
        </Button>
      </div>
    </div>
  );
}
