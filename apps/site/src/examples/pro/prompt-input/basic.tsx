import { useState } from "react";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

export default function PromptInputBasic() {
  const [sent, setSent] = useState("");
  return (
    <div className="w-full max-w-xl space-y-3">
      <PromptInput
        onSubmit={(event) => {
          const form = event.currentTarget;
          const value = String(new FormData(form).get("prompt") ?? "").trim();
          if (!value) return;
          setSent(value);
          form.reset();
        }}
      >
        <PromptInput.Textarea name="prompt" placeholder="输入一条消息，Enter 发送…" required />
        <PromptInput.Footer>
          <PromptInput.Tools>
            <span className="text-xs text-muted-foreground">Shift + Enter 换行</span>
          </PromptInput.Tools>
          <PromptInput.Actions>
            <PromptInput.Submit />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      <p role="status" className="whitespace-pre-wrap text-sm text-muted-foreground">
        {sent ? `已提交：${sent}` : "提交后在这里查看实际输入。"}
      </p>
    </div>
  );
}
