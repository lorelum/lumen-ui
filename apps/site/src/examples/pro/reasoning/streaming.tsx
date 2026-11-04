import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Reasoning } from "@lorelum/lumen-ui/pro/reasoning";
import { Markdown } from "@lorelum/lumen-ui/components/markdown";
const notes = [
  "先核对任务导航与页头的共同状态。",
  "继续检查滚动位置是否随记录更新保持稳定。",
  "核对结束，原始判断与结果均保留供回看。",
];
export default function ReasoningStreaming() {
  const [count, setCount] = useState(1);
  const completed = count === notes.length;
  return (
    <div className="w-full max-w-xl space-y-3">
      <Button size="sm" disabled={completed} onClick={() => setCount((value) => value + 1)}>
        追加公开摘要
      </Button>
      <Reasoning title="检查布局" status={completed ? "completed" : "running"} defaultOpen>
        <Markdown streaming={!completed}>{notes.slice(0, count).join("\n\n")}</Markdown>
      </Reasoning>
    </div>
  );
}
