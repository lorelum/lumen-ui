import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
import type { ToolPreset } from "./types";

export function CommandDetails({ preset }: { preset: Extract<ToolPreset, { kind: "command" }> }) {
  return (
    <div className="space-y-2">
      {preset.output === "" ? (
        <p className="text-muted-foreground">无输出</p>
      ) : preset.output !== undefined ? (
        <CodeBlock code={preset.output} showHeader={false} />
      ) : null}
      {preset.exitCode !== undefined && (
        <p className="text-xs text-muted-foreground">退出码：{preset.exitCode}</p>
      )}
    </div>
  );
}
