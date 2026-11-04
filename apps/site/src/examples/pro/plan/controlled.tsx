import { useState } from "react";
import { Plan } from "@lorelum/lumen-ui/pro/plan";
import { Button } from "@lorelum/lumen-ui/components/button";
const steps = [
  { id: "review", title: "核对改动", status: "completed" as const },
  { id: "verify", title: "验证安装", status: "waiting" as const },
];
export default function PlanControlled() {
  const [open, setOpen] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return (
    <div className="w-full min-w-0 max-w-xl space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="flat"
          color="default"
          disabled={disabled}
          onClick={() => setOpen(!open)}
        >
          {open ? "收起步骤" : "查看步骤"}
        </Button>
        <Button size="sm" variant="flat" color="default" onClick={() => setDisabled(!disabled)}>
          {disabled ? "允许展开" : "禁用展开"}
        </Button>
      </div>
      <Plan title="交付计划" steps={steps} open={open} onOpenChange={setOpen} disabled={disabled} />
    </div>
  );
}
