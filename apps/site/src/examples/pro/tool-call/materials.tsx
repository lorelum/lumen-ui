import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
const calls = [{ id: "files", title: "检查文件", status: "completed" as const }];
export default function ToolCallMaterials() {
  return (
    <div className="w-full space-y-4">
      <ToolCall title="默认：嵌入正文" status="completed" calls={calls} />
      <ToolCall title="Panel：独立检查区域" status="completed" calls={calls} material="panel" />
    </div>
  );
}
