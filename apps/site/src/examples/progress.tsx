import { useState } from "react";
import { Progress, ProgressLabel, ProgressValue } from "@lorelum/lumen-ui/components/progress";
import { Button } from "@lorelum/lumen-ui/components/button";
export default function ProgressExample() {
  const [value, setValue] = useState(40);
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Progress value={value}>
        <ProgressLabel>组件文档</ProgressLabel>
        <ProgressValue />
      </Progress>
      <div className="flex gap-2">
        <Button
          variant="glass"
          color="default"
          size="sm"
          onClick={() => setValue(Math.max(0, value - 10))}
          disabled={value === 0}
        >
          减少
        </Button>
        <Button
          size="sm"
          onClick={() => setValue(Math.min(100, value + 10))}
          disabled={value === 100}
        >
          推进 10%
        </Button>
      </div>
    </div>
  );
}
