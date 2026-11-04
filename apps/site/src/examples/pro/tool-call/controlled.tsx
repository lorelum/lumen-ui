import { useState } from "react";
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { Button } from "@lorelum/lumen-ui/components/button";
export default function ToolCallControlled() {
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
          {open ? "收起调用" : "展开调用"}
        </Button>
        <Button size="sm" variant="flat" color="default" onClick={() => setDisabled(!disabled)}>
          {disabled ? "允许展开" : "禁用展开"}
        </Button>
      </div>
      <ToolCall
        summary="查看这组工具的原始记录"
        open={open}
        onOpenChange={setOpen}
        disabled={disabled}
        calls={[
          {
            id: "custom-1",
            toolName: "check_package_exports",
            status: "completed",
            output: "All package exports resolved",
          },
        ]}
        renderDetails={(call) => <p>{call.output}</p>}
      />
    </div>
  );
}
