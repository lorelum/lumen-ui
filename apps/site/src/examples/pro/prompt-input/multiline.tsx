import { useState } from "react";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

export default function PromptInputMultiline() {
  const [sendOnEnter, setSendOnEnter] = useState(false);
  const [draft, setDraft] = useState(
    Array.from(
      { length: 14 },
      (_, index) => `${index + 1}. 检查工作记录，归纳实际完成的事项与下一步。`,
    ).join("\n"),
  );
  const [sent, setSent] = useState("");
  return (
    <div className="w-full max-w-xl space-y-3">
      <label className="flex items-center gap-2 text-sm">
        <Checkbox checked={sendOnEnter} onCheckedChange={setSendOnEnter} />
        Enter 发送
      </label>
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
          rows={2}
          submitOnEnter={sendOnEnter}
          style={{ maxHeight: "12rem" }}
        />
        <PromptInput.Footer>
          <PromptInput.Tools />
          <PromptInput.Actions>
            <PromptInput.Submit />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      {sent && (
        <p role="status" className="text-sm text-muted-foreground">
          已接受 {sent.split("\n").length} 行内容。
        </p>
      )}
    </div>
  );
}
