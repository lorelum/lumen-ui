import { useEffect, useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

const source = `// 逐步生成一段配置，字符串和括号可能暂未闭合。
export const settings = {
  name: "LumenUI",
  appearance: {
    theme: "linen",
    radius: "medium",
  },
};`;

export default function CodeBlockStreaming() {
  const [length, setLength] = useState(60);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setLength((value) => Math.min(source.length, value + 3)), 60);
    return () => clearInterval(timer);
  }, [running]);
  useEffect(() => {
    if (length === source.length) setRunning(false);
  }, [length]);

  return (
    <div className="grid w-full gap-3">
      <div className="flex items-center gap-3">
        <Button
          size="sm"
          onClick={() => {
            if (running) {
              setRunning(false);
              return;
            }
            if (length === source.length) setLength(0);
            setRunning(true);
          }}
        >
          {running ? "暂停生成" : length === source.length ? "重新生成" : "继续生成"}
        </Button>
        <span className="text-xs text-muted-foreground" role="status">
          {running ? "正在生成" : length === source.length ? "生成完成" : "已暂停"}
        </span>
      </div>
      <CodeBlock filename="settings.ts" language="typescript" code={source.slice(0, length)} />
    </div>
  );
}
