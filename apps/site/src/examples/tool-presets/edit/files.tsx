import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { useToolPresetProps } from "@lorelum/lumen-ui-tool-presets";
const call = {
  id: "edit-files",
  toolName: "Edit",
  status: "completed" as const,
  files: [
    {
      path: "src/greeting.ts",
      before: 'export const greeting = "Hello";',
      after: 'export const greeting = "你好";',
    },
    {
      path: "src/welcome.ts",
      before: 'export const welcome = "Welcome";',
      after: 'export const welcome = "欢迎";',
    },
  ],
};
export default function EditFiles() {
  const props = useToolPresetProps([call], {
    getPreset: (item) => ({ kind: "edit", source: { kind: "files", files: item.files } }),
    diffOptions: { diffStyle: "unified" },
  });
  return (
    <ToolCall.Item className="mx-auto w-full min-w-0 max-w-xl" call={call} defaultOpen {...props} />
  );
}
