import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";

export default function ToolCallBasic() {
  return (
    <ToolCall status="completed" defaultOpen className="w-full max-w-xl">
      <ToolCall.Trigger>read_file</ToolCall.Trigger>
      <ToolCall.Content>
        <div className="space-y-3">
          <ToolCall.Input code={JSON.stringify({ path: "release-notes.md" }, null, 2)} />
          <ToolCall.Output code={JSON.stringify({ title: "发布记录", changes: 2 }, null, 2)} />
        </div>
      </ToolCall.Content>
    </ToolCall>
  );
}
