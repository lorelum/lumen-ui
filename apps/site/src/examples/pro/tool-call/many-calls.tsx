import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
type Call = ToolCallData<{ path?: string; command?: string }, string>;
const batches: Call[][] = Array.from({ length: 4 }, (_, batch) =>
  Array.from({ length: 20 }, (_, index) =>
    index % 4 === 0
      ? {
          id: `${batch}-${index}`,
          toolName: "Bash",
          status: "completed",
          input: { command: `bun run check:${batch}-${index}` },
          output: "Check completed",
        }
      : {
          id: `${batch}-${index}`,
          toolName: "Read",
          status: "completed",
          input: { path: `src/module-${batch}-${index}.ts` },
          output: "export {};",
        },
  ),
);
export default function ToolCallManyCalls() {
  return (
    <div className="w-full min-w-0 max-w-xl space-y-3">
      <p className="text-sm">以下四段共包含 80 次独立工具调用，摘要由记录生成。</p>
      {batches.map((calls, index) => (
        <ToolCall
          key={index}
          calls={calls}
          getMetadata={(call) =>
            call.toolName === "Read"
              ? {
                  target: call.input?.path,
                  activity: {
                    kind: "read",
                    resources: call.input?.path ? [call.input.path] : undefined,
                  },
                }
              : { target: call.input?.command, activity: { kind: "command", count: 1 } }
          }
        />
      ))}
    </div>
  );
}
