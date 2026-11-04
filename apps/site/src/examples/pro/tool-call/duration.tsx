import { useEffect, useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";

export default function ToolCallDuration() {
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [call, setCall] = useState<ToolCallData<{ command: string }, string>>({
    id: "sleep",
    toolName: "Bash",
    status: "waiting",
    input: { command: "sleep 10s" },
    metadata: { target: "sleep 10s", activity: { kind: "command", count: 1 } },
  });
  useEffect(() => {
    if (startedAt === null) return;
    const timer = setInterval(() => {
      const durationMs = performance.now() - startedAt;
      const done = durationMs >= 10000;
      setCall((previous) => ({
        ...previous,
        status: done ? "completed" : "running",
        durationMs,
        output: done ? "Process exited with code 0 (local example)" : undefined,
      }));
      if (done) setStartedAt(null);
    }, 1000);
    return () => clearInterval(timer);
  }, [startedAt]);
  return (
    <div className="w-full min-w-0 max-w-xl space-y-3">
      <Button
        size="sm"
        variant="flat"
        color="default"
        disabled={startedAt !== null}
        onClick={() => {
          setCall((previous) => ({
            ...previous,
            status: "running",
            durationMs: 0,
            output: undefined,
          }));
          setStartedAt(performance.now());
        }}
      >
        模拟运行 10 秒
      </Button>
      <ToolCall.Item
        call={call}
        defaultOpen
        renderDetails={(item) => (
          <CodeBlock
            filename="Shell"
            language="sh"
            code={`$ ${item.input?.command ?? ""}${item.output ? `\n${item.output}` : ""}`}
          />
        )}
      />
    </div>
  );
}
