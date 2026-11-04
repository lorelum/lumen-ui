import { useState } from "react";
import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
import { Button } from "@lorelum/lumen-ui/components/button";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

type Call = ToolCallData<{ path: string }, string>;
const snapshots: Call[] = [
  { id: "read-1", toolName: "Read", status: "input-streaming", inputText: '{"path":"src/' },
  { id: "read-1", toolName: "Read", status: "waiting", input: { path: "src/app.tsx" } },
  { id: "read-1", toolName: "Read", status: "running", input: { path: "src/app.tsx" } },
  {
    id: "read-1",
    toolName: "Read",
    status: "completed",
    input: { path: "src/app.tsx" },
    output: "export function App() {}",
  },
];
const labels = ["接收参数片段", "参数完整", "开始执行", "返回结果"];
export default function ToolCallStreaming() {
  const [phase, setPhase] = useState(0);
  return (
    <div className="w-full min-w-0 max-w-xl space-y-3">
      <div className="flex flex-wrap gap-2">
        {labels.map((label, index) => (
          <Button
            key={label}
            size="sm"
            variant="flat"
            color={phase === index ? "primary" : "default"}
            aria-pressed={phase === index}
            onClick={() => setPhase(index)}
          >
            {label}
          </Button>
        ))}
      </div>
      <ToolCall
        calls={[snapshots[phase]!]}
        getMetadata={(call) => ({
          target: call.input?.path,
          activity: { kind: "read", resources: call.input?.path ? [call.input.path] : undefined },
        })}
        renderDetails={(call) =>
          call.status === "input-streaming" ? (
            <CodeBlock filename="尚未完整的参数" language="text" code={call.inputText ?? ""} />
          ) : (
            <>
              <p>路径：{call.input?.path}</p>
              {call.output !== undefined ? (
                <CodeBlock filename="读取结果" language="typescript" code={call.output} />
              ) : (
                <p>尚未返回结果。</p>
              )}
            </>
          )
        }
      />
    </div>
  );
}
