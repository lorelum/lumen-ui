import { useEffect, useRef, useState } from "react";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

export default function PromptInputControlled() {
  const [draft, setDraft] = useState("");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState("等待输入。");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return (
    <div className="w-full max-w-xl space-y-3">
      <PromptInput
        variant="flat"
        onSubmit={() => {
          if (running || !draft.trim()) return;
          setResult(`正在整理：${draft.trim()}`);
          setDraft("");
          setRunning(true);
          timer.current = setTimeout(() => {
            setResult("本地模拟已完成，可以继续输入。");
            setRunning(false);
          }, 4000);
        }}
      >
        <PromptInput.Textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="描述任务；提交后可点击停止…"
        />
        <PromptInput.Footer>
          <PromptInput.Tools>
            <span className="text-xs text-muted-foreground">本地模拟，不发送网络请求</span>
          </PromptInput.Tools>
          <PromptInput.Actions>
            {running ? (
              <PromptInput.Stop
                onClick={() => {
                  if (timer.current) clearTimeout(timer.current);
                  setRunning(false);
                  setResult("已停止，保留输入草稿。");
                }}
              />
            ) : (
              <PromptInput.Submit disabled={!draft.trim()} />
            )}
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      <p role="status" className="text-sm text-muted-foreground">
        {result}
      </p>
    </div>
  );
}
