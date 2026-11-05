import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
import type { ToolPreset } from "./types";

export function ReadDetails({ preset }: { preset: Extract<ToolPreset, { kind: "read" }> }) {
  if (preset.content === undefined) return null;
  return preset.content === "" ? (
    <p className="text-muted-foreground">文件内容为空</p>
  ) : (
    <CodeBlock code={preset.content} language={preset.language} showHeader={false} />
  );
}
