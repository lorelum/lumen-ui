import { FileDiff, type FileDiffOptions } from "@pierre/diffs/react";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
import { useLumenTheme } from "@lorelum/lumen-ui/themes";
import type { CSSProperties } from "react";
import type { EditPresentation } from "./presentation";

// Pierre's public custom properties cross the shadow boundary by inheritance.
const diffStyle: CSSProperties & Record<`--${string}`, string> = {
  "--diffs-light": "var(--foreground)",
  "--diffs-dark": "var(--foreground)",
  "--diffs-light-bg": "var(--background)",
  "--diffs-dark-bg": "var(--background)",
  "--diffs-addition-color-override": "var(--success)",
  "--diffs-deletion-color-override": "var(--destructive)",
  "--diffs-bg-addition-override": "color-mix(in oklch, var(--success) 12%, var(--background))",
  "--diffs-bg-deletion-override": "color-mix(in oklch, var(--destructive) 12%, var(--background))",
  "--diffs-bg-addition-emphasis-override":
    "color-mix(in oklch, var(--success) 24%, var(--background))",
  "--diffs-bg-deletion-emphasis-override":
    "color-mix(in oklch, var(--destructive) 24%, var(--background))",
  "--diffs-fg-number-override": "var(--muted-foreground)",
  "--diffs-font-family": "var(--font-mono)",
};

export function EditDetails({
  edit,
  options,
}: {
  edit: EditPresentation;
  options?: FileDiffOptions<undefined, undefined>;
}) {
  const { mode } = useLumenTheme();
  if (!edit.valid)
    return (
      <div className="space-y-2">
        <p className="text-muted-foreground">差异数据不完整</p>
        <CodeBlock code={edit.patch} showHeader={false} />
      </div>
    );
  return (
    <div className="min-w-0 space-y-3">
      {edit.files.map((file, index) => (
        <FileDiff
          key={`${index}:${file.name}`}
          fileDiff={file}
          style={diffStyle}
          options={{ themeType: mode, ...options }}
        />
      ))}
    </div>
  );
}
