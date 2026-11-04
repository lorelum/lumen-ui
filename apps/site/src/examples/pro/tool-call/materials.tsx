import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
const calls: ToolCallData[] = [
  {
    id: "read",
    toolName: "Read",
    status: "completed",
    metadata: { target: "src/app.tsx", activity: { kind: "read", resources: ["src/app.tsx"] } },
  },
];
export default function ToolCallMaterials() {
  return (
    <div className="w-full min-w-0 max-w-xl space-y-4">
      <div>
        <p className="mb-2 text-xs text-muted-foreground">默认：嵌入正文</p>
        <ToolCall calls={calls} />
      </div>
      <div>
        <p className="mb-2 text-xs text-muted-foreground">Panel：独立检查区域</p>
        <ToolCall calls={calls} material="panel" />
      </div>
    </div>
  );
}
