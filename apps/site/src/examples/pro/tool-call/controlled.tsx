import { useState } from "react";
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { Button } from "@lorelum/lumen-ui/components/button";
export default function ToolCallControlled() {
  const [open, setOpen] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant="flat"
          color="default"
          disabled={disabled}
          onClick={() => setOpen(!open)}
        >
          {open ? "收起阶段" : "展开阶段"}
        </Button>
        <Button size="sm" variant="flat" color="default" onClick={() => setDisabled(!disabled)}>
          {disabled ? "允许展开" : "禁用展开"}
        </Button>
      </div>
      <ToolCall
        title="检查命名约定"
        status="completed"
        open={open}
        onOpenChange={setOpen}
        disabled={disabled}
        calls={[
          {
            id: "names",
            title: "检查组件导出",
            status: "completed",
            summary: "公开值采用点式 API",
          },
        ]}
        renderDetails={() => <p>保留可调用根和 Item，删除旧平铺部件。</p>}
      />
    </div>
  );
}
