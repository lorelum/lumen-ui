import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

type ReadCall = ToolCallData<{ path: string }, { content: string }> & { toolName: "Read" };
const call: ReadCall = {
  id: "read",
  toolName: "Read",
  status: "completed",
  input: { path: "src/greeting.ts" },
  output: { content: 'export const greeting = "Hello";' },
  metadata: {
    target: "src/greeting.ts",
    activity: { kind: "read", resources: ["src/greeting.ts"] },
  },
};

export default function ToolCallDetails() {
  return (
    <ToolCall
      className="mx-auto w-full min-w-0 max-w-xl"
      calls={[call]}
      defaultOpen
      renderDetails={(item) => (
        <CodeBlock
          filename={item.input?.path}
          language="typescript"
          code={item.output?.content ?? ""}
        />
      )}
    />
  );
}
