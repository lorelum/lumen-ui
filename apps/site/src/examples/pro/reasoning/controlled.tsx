import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Reasoning } from "@lorelum/lumen-ui/pro/reasoning";

export default function ReasoningControlled() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full min-w-0 max-w-xl space-y-3">
      <Button variant="flat" color="default" size="sm" onClick={() => setOpen((value) => !value)}>
        {open ? "收起内容" : "展开内容"}
      </Button>
      <Reasoning
        type="raw"
        text="这段实际内容与外部按钮使用同一份展开状态，可以从任一入口切换。"
        status="completed"
        durationMs={1800}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  );
}
