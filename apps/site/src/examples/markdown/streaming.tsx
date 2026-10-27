import { useEffect, useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Markdown } from "@lorelum/lumen-ui/components/markdown";

const answer =
  "### 增量回复\n\n这一段包含 **尚未闭合的强调**，文本到达时会保持可读。\n\n```typescript\nconst message = 'Hello';\nconsole.log(message);\n```\n\n回复完成。";

export default function MarkdownStreaming() {
  const [length, setLength] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(
      () => setLength((value) => Math.min(value + 3, answer.length)),
      80,
    );
    return () => window.clearInterval(timer);
  }, [running]);
  useEffect(() => {
    if (length === answer.length) setRunning(false);
  }, [length]);
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="flex gap-2">
        <Button
          size="sm"
          onClick={() => {
            if (length === answer.length) setLength(0);
            setRunning(!running);
          }}
        >
          {running ? "暂停" : length === answer.length ? "重新播放" : "开始 / 继续"}
        </Button>
        <Button
          size="sm"
          variant="flat"
          color="default"
          onClick={() => {
            setRunning(false);
            setLength(0);
          }}
        >
          重置
        </Button>
      </div>
      <div className="min-h-64">
        <Markdown streaming={length < answer.length}>{answer.slice(0, length)}</Markdown>
      </div>
    </div>
  );
}
