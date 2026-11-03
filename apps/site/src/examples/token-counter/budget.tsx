import { useState } from "react";
import { TokenCounter } from "@lorelum/lumen-ui/components/token-counter";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Switch } from "@lorelum/lumen-ui/components/switch";

const usage = [3200, 6800, 8000, 8400];
export default function Example() {
  const [step, setStep] = useState(0);
  const [estimated, setEstimated] = useState(true);
  return (
    <div className="flex w-80 max-w-full flex-col gap-4">
      <div className="flex items-center justify-between gap-6">
        <TokenCounter value={usage[step]!} limit={8000} estimated={estimated} />
        <TokenCounter variant="text" value={usage[step]!} limit={8000} estimated={estimated} />
      </div>
      <TokenCounter variant="bar" value={usage[step]!} limit={8000} estimated={estimated} />
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" variant="flat" onClick={() => setStep((step + 1) % usage.length)}>
          切换用量
        </Button>
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={estimated} onCheckedChange={setEstimated} />
          估算值
        </label>
      </div>
    </div>
  );
}
