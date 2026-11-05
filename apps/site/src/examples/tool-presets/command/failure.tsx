import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { useToolPresetProps } from "@lorelum/lumen-ui-tool-presets";
const call = {
  id: "failed-command",
  toolName: "Bash",
  status: "failed" as const,
  command: "bun run typecheck",
  output: "src/app.ts(3,7): error TS2322: Type 'string' is not assignable to type 'number'.",
  error: "类型检查失败",
  exitCode: 2,
};
export default function CommandFailure() {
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
