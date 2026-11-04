import { useEffect, useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { PromptInput } from "@lorelum/lumen-ui/pro/prompt-input";

export default function PromptInputControlled() {
  const [draft, setDraft] = useState("");
  const [active, setActive] = useState<string | null>(null);
  const [queue, setQueue] = useState<string[]>([]);
  const [paused, setPaused] = useState(false);
  const [allowQueue, setAllowQueue] = useState(true);
  const [result, setResult] = useState("提交后模拟运行六秒，可继续输入。");
  useEffect(() => {
    if (active === null) return;
    const timer = setTimeout(() => {
      setResult(`已完成：${active}`);
      setActive(null);
    }, 6000);
    return () => clearTimeout(timer);
  }, [active]);
  useEffect(() => {
    if (active !== null || paused || !queue.length) return;
    setActive(queue[0]);
    setQueue((previous) => previous.slice(1));
  }, [active, paused, queue]);
  return (
    <div className="w-full max-w-xl space-y-3">
      <label className="flex items-center gap-2 text-sm">
        <Checkbox checked={allowQueue} onCheckedChange={setAllowQueue} />
        运行时允许排队
      </label>
      {queue.length > 0 && (
        <div className="space-y-1">
          {queue.map((task, index) => (
            <div key={`${index}-${task}`} className="flex items-center gap-2 text-sm">
              <span className="min-w-0 flex-1 truncate">
                {index + 1}. {task}
              </span>
              <Button
                variant="clear"
                color="default"
                size="sm"
                disabled={Boolean(draft)}
                title={draft ? "先发送或清空草稿再编辑" : undefined}
                onClick={() => {
                  setDraft(task);
                  setQueue((previous) => previous.filter((_, position) => position !== index));
                }}
              >
                编辑
              </Button>
              <Button
                variant="clear"
                color="default"
                size="sm"
                onClick={() =>
                  setQueue((previous) => previous.filter((_, position) => position !== index))
                }
              >
                移除
              </Button>
            </div>
          ))}
          {paused && (
            <Button variant="flat" color="default" size="sm" onClick={() => setPaused(false)}>
              继续待发任务
            </Button>
          )}
        </div>
      )}
      <PromptInput
        runState={active === null ? "idle" : "running"}
        allowQueue={allowQueue}
        submitDisabled={!draft.trim()}
        onSubmit={(_event, { intent }) => {
          if (intent === "queue") setQueue((previous) => [...previous, draft]);
          else setActive(draft);
          setDraft("");
        }}
      >
        <PromptInput.Textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={active ? "继续写下一条任务…" : "描述你的任务…"}
        />
        <PromptInput.Footer>
          <PromptInput.Tools>
            {active && !allowQueue && (
              <span className="text-xs text-muted-foreground">可以继续输入，任务结束后发送</span>
            )}
          </PromptInput.Tools>
          <PromptInput.Actions>
            <PromptInput.Submit />
            <PromptInput.Stop
              onClick={() => {
                setActive(null);
                setPaused(true);
                setResult("已停止，草稿和待发任务已保留。");
              }}
            />
          </PromptInput.Actions>
        </PromptInput.Footer>
      </PromptInput>
      <p role="status" className="text-sm text-muted-foreground">
        {active ? `正在处理：${active}` : result}
      </p>
    </div>
  );
}
