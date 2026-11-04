import { useState } from "react";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

export default function PromptInputBasic() {
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState("");
  return (
    <div className="w-full max-w-xl space-y-3">
      <PromptInput
        submitDisabled={!draft.trim()}
        onSubmit={() => {
          setSent(draft);
          setDraft("");
        }}
      >
        <PromptInput.Textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="描述你的任务…"
        />
        <PromptInput.Footer>
          <PromptInput.Tools />
          <PromptInput.Actions>
            <PromptInput.Submit />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      {sent && (
        <p role="status" className="whitespace-pre-wrap text-sm text-muted-foreground">
          已提交：{sent}
        </p>
      )}
    </div>
  );
}
