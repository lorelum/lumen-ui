import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { useToolPresetProps } from "@lorelum/lumen-ui-tool-presets";
const calls = [
  {
    id: "empty",
    toolName: "Read",
    status: "completed" as const,
    path: "src/empty.ts",
    content: "",
  },
  {
    id: "pending",
    toolName: "Read",
    status: "running" as const,
    path: "src/pending.ts",
    content: undefined,
  },
];
export default function EmptyRead() {
  const props = useToolPresetProps(calls, {
    getPreset: (call) => ({ kind: "read", path: call.path, content: call.content }),
  });
  return (
    <div className="mx-auto w-full min-w-0 max-w-xl">
      {calls.map((call) => (
        <ToolCall.Item key={call.id} call={call} defaultOpen {...props} />
      ))}
    </div>
  );
}
