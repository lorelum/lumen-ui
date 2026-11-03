import { useEffect, useRef, useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import type { StatusState } from "@lorelum/lumen-ui/components/status";

export default function ToolCallRetry() {
  const [status, setStatus] = useState<StatusState>("failed");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const retry = () => {
    setStatus("running");
    timer.current = setTimeout(() => setStatus("completed"), 1200);
  };
  return (
    <ToolCall status={status} defaultOpen className="w-full max-w-xl">
      <ToolCall.Trigger>search_notes</ToolCall.Trigger>
      <ToolCall.Content>
        <div className="space-y-3">
          <ToolCall.Input code={JSON.stringify({ query: "布局约定" }, null, 2)} />
          {status === "failed" ? (
            <>
              <p role="alert" className="text-sm text-destructive">
                本地演示搜索失败，输入仍然保留。
              </p>
              <Button size="sm" onClick={retry}>
                重试搜索
              </Button>
            </>
          ) : status === "running" ? (
            <p role="status" className="text-sm text-muted-foreground">
              正在重新搜索演示资料…
            </p>
          ) : (
            <ToolCall.Output
              code={JSON.stringify(
                { matches: ["导航与页头共享状态", "向上阅读不抢滚动"] },
                null,
                2,
              )}
            />
          )}
        </div>
      </ToolCall.Content>
    </ToolCall>
  );
}
