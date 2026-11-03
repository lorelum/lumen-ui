import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";

export default function ToolCallControlled() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full max-w-xl space-y-3">
      <Button size="sm" variant="flat" onClick={() => setOpen(!open)}>
        {open ? "收起详情" : "查看取消的调用"}
      </Button>
      <ToolCall status="cancelled" variant="plain" open={open} onOpenChange={setOpen}>
        <ToolCall.Trigger>summarize_notes</ToolCall.Trigger>
        <ToolCall.Content>
          <ToolCall.Input code={JSON.stringify({ source: "notes.md", format: "short" }, null, 2)} />
          <p className="mt-3 text-sm text-muted-foreground">
            调用已取消，输入保留；是否重新运行由应用决定。
          </p>
        </ToolCall.Content>
      </ToolCall>
    </div>
  );
}
