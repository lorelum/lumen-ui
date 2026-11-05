import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { useToolPresetProps } from "@lorelum/lumen-ui-tool-presets";
const call = {
  id: "edit",
  toolName: "Edit",
  status: "completed" as const,
  patch:
    '--- a/src/greeting.ts\n+++ b/src/greeting.ts\n@@ -1 +1 @@\n-export const greeting = "Hello";\n+export const greeting = "你好";\n',
};
export default function EditPatch() {
  const props = useToolPresetProps([call], {
    getPreset: (item) => ({ kind: "edit", source: { kind: "patch", patch: item.patch } }),
    diffOptions: { diffStyle: "unified" },
  });
  return (
    <ToolCall.Item className="mx-auto w-full min-w-0 max-w-xl" call={call} defaultOpen {...props} />
  );
}
