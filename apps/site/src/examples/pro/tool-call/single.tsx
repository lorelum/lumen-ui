import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
export default function ToolCallSingle() {
  return (
    <ToolCall.Item
      className="w-full min-w-0 max-w-xl"
      call={{
        id: "read-1",
        toolName: "Read",
        status: "completed",
        input: { path: "src/app.tsx" },
        output: "export function App() {}",
      }}
      getMetadata={(call) => ({
        target: call.input.path,
        activity: { kind: "read", resources: [call.input.path] },
      })}
      renderDetails={(call) => (
        <CodeBlock filename={call.input.path} language="typescript" code={call.output} />
      )}
    />
  );
}
