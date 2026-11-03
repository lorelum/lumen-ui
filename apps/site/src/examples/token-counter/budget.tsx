import { useState } from "react";
import { TokenCounter } from "@lorelum/lumen-ui/components/token-counter";
import { Button } from "@lorelum/lumen-ui/components/button";

const usage = [3200, 6800, 8000, 8400];
export default function Example() {
  const [step, setStep] = useState(0);
  return (
    <div className="flex w-80 max-w-full flex-col gap-4">
      <div className="flex items-center justify-between gap-6">
        <TokenCounter value={usage[step]!} limit={8000} />
        <TokenCounter variant="text" value={usage[step]!} limit={8000} />
      </div>
      <TokenCounter variant="bar" value={usage[step]!} limit={8000} />
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" variant="flat" onClick={() => setStep((step + 1) % usage.length)}>
          切换用量
        </Button>
      </div>
    </div>
  );
}
