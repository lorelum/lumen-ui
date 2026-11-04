import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Reasoning } from "@lorelum/lumen-ui/pro/reasoning";

const notes = [
  "先核对任务导航与页头的共同状态。",
  "继续检查滚动位置是否随记录更新保持稳定。",
  "核对结束，保留原始判断与结果供回看。",
];
export default function ReasoningStreaming() {
  const [count, setCount] = useState(1);
  const completed = count === notes.length;
  return (
    <div className="w-full min-w-0 max-w-xl space-y-3">
      <Button size="sm" disabled={completed} onClick={() => setCount((value) => value + 1)}>
        追加原文
      </Button>
      <Reasoning
        type="raw"
        text={notes.slice(0, count).join("\n\n")}
        status={completed ? "completed" : "streaming"}
        durationMs={completed ? 3200 : undefined}
        defaultOpen
      />
    </div>
  );
}
