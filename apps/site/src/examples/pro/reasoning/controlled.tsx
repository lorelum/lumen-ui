import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Reasoning } from "@lorelum/lumen-ui/pro/reasoning";
export default function ReasoningControlled() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full max-w-xl space-y-3">
      <Button variant="flat" color="default" size="sm" onClick={() => setOpen((value) => !value)}>
        {open ? "收起摘要" : "展开摘要"}
      </Button>
      <Reasoning title="核对资料范围" status="completed" open={open} onOpenChange={setOpen}>
        当前摘要与外部按钮使用同一份展开状态，可以从任一入口切换。
      </Reasoning>
    </div>
  );
}
