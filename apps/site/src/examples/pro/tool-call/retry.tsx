import { useState } from "react";
import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
import { Button } from "@lorelum/lumen-ui/components/button";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
type Call = ToolCallData<{ command: string }, string>;
const initial: Call[] = [
  {
    id: "build-1",
    toolName: "Bash",
    status: "failed",
    input: { command: "bun run build" },
    output: "Error: missing example reference",
    error: "示例引用不存在",
  },
  { id: "types-1", toolName: "Bash", status: "running", input: { command: "bun run typecheck" } },
];
export default function ToolCallRetry() {
  const [calls, setCalls] = useState(initial);
  const [stopping, setStopping] = useState(false);
  const active = calls.some((call) => call.status === "running");
  function finish(cancelled: boolean) {
    setCalls((current) =>
      current.map((call) =>
        call.status === "running"
          ? {
              ...call,
              status: cancelled ? "cancelled" : "completed",
              output: cancelled ? "Execution cancelled" : "Completed without errors",
            }
          : call,
      ),
    );
    setStopping(false);
  }
  return (
    <div className="w-full min-w-0 max-w-xl space-y-3">
      <ToolCall
        calls={calls}
        getMetadata={(call) => ({
          target: call.input?.command,
          activity: { kind: "command", count: 1 },
        })}
        actions={
          active && (
            <Button
              size="xs"
              variant="flat"
              color="default"
              disabled={stopping}
              onClick={() => setStopping(true)}
            >
              {stopping ? "等待取消确认" : "停止"}
            </Button>
          )
        }
        renderDetails={(call) => (
          <>
            <CodeBlock filename="Shell" language="bash" code={call.input?.command ?? ""} />
            {call.output !== undefined && (
              <CodeBlock filename="输出" language="text" code={call.output} />
            )}
            {call.status === "failed" && (
              <Button
                size="sm"
                variant="flat"
                color="default"
                disabled={
                  stopping ||
                  calls.some((entry) => entry.id.startsWith("retry-") && entry.status === "running")
                }
                onClick={() =>
                  setCalls((current) => [
                    ...current,
                    {
                      id: `retry-${current.length}`,
                      toolName: call.toolName,
                      status: "running",
                      input: call.input,
                    },
                  ])
                }
              >
                模拟重试开始
              </Button>
            )}
          </>
        )}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="flat"
          color="default"
          disabled={!active || stopping}
          onClick={() => finish(false)}
        >
          模拟执行完成
        </Button>
        <Button
          size="sm"
          variant="flat"
          color="default"
          disabled={!stopping}
          onClick={() => finish(true)}
        >
          模拟取消确认
        </Button>
        <Button
          size="sm"
          variant="clear"
          color="default"
          onClick={() => {
            setCalls(initial);
            setStopping(false);
          }}
        >
          重置
        </Button>
      </div>
    </div>
  );
}
