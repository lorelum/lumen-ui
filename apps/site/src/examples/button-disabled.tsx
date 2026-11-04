import { useState } from "react";
import { Button } from "@lorelum/lumen-ui";
export default function Disabled() {
  const [clicks, setClicks] = useState(0);
  const increment = () => setClicks((count) => count + 1);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        <Button onClick={increment}>Enabled</Button>
        <Button disabled onClick={increment}>
          Disabled
        </Button>
        <Button disabled focusableWhenDisabled onClick={increment}>
          Focusable Disabled
        </Button>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        点击次数：{clicks}
      </p>
    </div>
  );
}
