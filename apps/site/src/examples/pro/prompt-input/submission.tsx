import { useEffect, useRef, useState } from "react";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

export default function PromptInputSubmission() {
  const [draft, setDraft] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [fail, setFail] = useState(true);
  const [result, setResult] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const revision = useRef(0);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return (
    <div className="w-full max-w-xl space-y-3">
      <label className="flex items-center gap-2 text-sm">
        <Checkbox checked={fail} onCheckedChange={setFail} />
        模拟接受失败
      </label>
      <PromptInput
        submitting={submitting}
        submitDisabled={!draft.trim()}
        onSubmit={() => {
          const snapshot = draft;
          const acceptedRevision = revision.current;
          setSubmitting(true);
          setResult("");
          timer.current = setTimeout(() => {
            setSubmitting(false);
            if (fail) setResult("未能接受任务，草稿仍然保留，请重试。");
            else {
              setResult(`已接受：${snapshot}`);
              if (revision.current === acceptedRevision) setDraft("");
            }
          }, 1000);
        }}
      >
        <PromptInput.Textarea
          value={draft}
          onChange={(event) => {
            revision.current += 1;
            setDraft(event.target.value);
          }}
          placeholder="接受期间仍可编辑，晚到的结果不会清掉新草稿…"
        />
        <PromptInput.Footer>
          <PromptInput.Tools />
          <PromptInput.Actions>
            <PromptInput.Submit />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      {result && (
        <p role="status" className="text-sm text-muted-foreground">
          {result}
        </p>
      )}
    </div>
  );
}
