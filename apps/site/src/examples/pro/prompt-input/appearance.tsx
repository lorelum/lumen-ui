import { useState } from "react";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";
import type { MaterialInput } from "@lorelum/lumen-ui/themes";

const appearances = [
  { label: "Glass", variant: "glass" as const },
  { label: "Flat", variant: "flat" as const },
  { label: "Panel", variant: "glass" as const, material: "panel" as MaterialInput },
];
export default function PromptInputAppearance() {
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [result, setResult] = useState("");
  return (
    <div className="w-full max-w-xl space-y-4">
      {appearances.map(({ label, variant, ...appearance }) => (
        <div key={label} className="space-y-2">
          <p className="text-sm">{label}</p>
          <PromptInput
            variant={variant}
            {...appearance}
            submitDisabled={!drafts[label]?.trim()}
            onSubmit={() => {
              setResult(drafts[label]);
              setDrafts((previous) => ({ ...previous, [label]: "" }));
            }}
          >
            <PromptInput.Textarea
              value={drafts[label] ?? ""}
              onChange={(event) =>
                setDrafts((previous) => ({ ...previous, [label]: event.target.value }))
              }
              placeholder="描述你的任务…"
            />
            <PromptInput.Footer>
              <PromptInput.Tools />
              <PromptInput.Actions>
                <PromptInput.Submit />
              </PromptInput.Actions>
            </PromptInput.Footer>
          </PromptInput>
        </div>
      ))}
      {result && (
        <p role="status" className="text-sm text-muted-foreground">
          已提交：{result}
        </p>
      )}
    </div>
  );
}
