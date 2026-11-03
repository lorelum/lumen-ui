import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Shimmer } from "@lorelum/lumen-ui/components/shimmer";

export default function Example() {
  const [active, setActive] = useState(true);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-8">
        {[0.5, 1, 2].map((speed) => (
          <div key={speed} className="flex flex-col items-center gap-2">
            <Shimmer active={active} speed={speed}>
              正在处理…
            </Shimmer>
            <span className="text-sm text-muted-foreground">{speed}×</span>
          </div>
        ))}
      </div>
      <Button variant="flat" aria-pressed={!active} onClick={() => setActive(!active)}>
        减少动画
      </Button>
    </div>
  );
}
