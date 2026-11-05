import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { useToolPresetProps } from "@lorelum/lumen-ui-tool-presets";
const call = {
  id: "command",
  toolName: "Bash",
  status: "completed" as const,
  command: "bun run typecheck",
  output: "TypeScript: no errors found.",
  exitCode: 0,
};
export default function CommandOutput() {
  const props = useToolPresetProps([call], {
    getPreset: (item) => ({
      kind: "command",
      command: item.command,
      output: item.output,
      exitCode: item.exitCode,
    }),
  });
  return (
    <ToolCall.Item className="mx-auto w-full min-w-0 max-w-xl" call={call} defaultOpen {...props} />
  );
}
