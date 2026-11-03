import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Shimmer } from "@lorelum/lumen-ui/components/shimmer";

export default function Example() {
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-8">
        {[0.75, 1, 1.5].map((speed) => (
          <div key={speed} className="flex flex-col items-center gap-2">
            <Shimmer paused={paused} speed={speed} direction={direction}>
              正在分析来源…
            </Shimmer>
            <span className="text-sm text-muted-foreground">{speed}×</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="flat" aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? "继续播放" : "暂停播放"}
        </Button>
        <Button
          variant="flat"
          aria-pressed={direction === "left"}
          onClick={() => setDirection(direction === "right" ? "left" : "right")}
        >
          {direction === "right" ? "向左播放" : "向右播放"}
        </Button>
      </div>
    </div>
  );
}
