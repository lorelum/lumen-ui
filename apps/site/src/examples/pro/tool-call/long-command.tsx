import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";

const command =
  "bun run --cwd packages/ui typecheck && bun run --cwd apps/playground typecheck && bun run --cwd apps/site typecheck && bun test packages/ui/src/pro --timeout 15000";
export default function ToolCallLongCommand() {
  const [running, setRunning] = useState(true);
  const call: ToolCallData<{ command: string }, string> = {
    id: "check-workspace",
    toolName: "Bash",
    status: running ? "running" : "completed",
    input: { command },
    output: running ? undefined : "Typecheck passed\nTests passed (local example)",
    metadata: { target: command, activity: { kind: "command", count: 4 } },
  };
  return (
    <div className="w-full min-w-0 max-w-xl space-y-3">
      <Button
        size="sm"
        variant="flat"
        color="default"
        onClick={() => setRunning((value) => !value)}
      >
        {running ? "标记完成" : "重新演示运行中"}
      </Button>
      <ToolCall
        calls={[call]}
        defaultOpen
        renderDetails={(item) => (
          <CodeBlock
            language="sh"
            code={`${item.input?.command ?? ""}${item.output ? `\n${item.output}` : ""}`}
            showHeader={false}
          />
        )}
      />
    </div>
  );
}
