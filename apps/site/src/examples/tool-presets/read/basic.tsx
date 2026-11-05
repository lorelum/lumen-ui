import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { useToolPresetProps } from "@lorelum/lumen-ui-tool-presets";
const call = {
  id: "read",
  toolName: "Read",
  status: "completed" as const,
  input: { path: "src/components/button.tsx" },
  output: "export function Button() {\n  return <button>Continue</button>;\n}",
};
export default function ReadPreset() {
  const props = useToolPresetProps([call], {
    getPreset: (item) => ({
      kind: "read",
      path: item.input.path,
      content: item.output,
      language: "tsx",
    }),
  });
  return (
    <ToolCall.Item className="mx-auto w-full min-w-0 max-w-xl" call={call} defaultOpen {...props} />
  );
}
