import { Button } from "@lorelum/lumen-ui/components/button";
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import type { DemoTool } from "../model/scenarios";

export function AgentToolCall({ tool, onRetry }: { tool: DemoTool; onRetry: () => void }) {
  return (
    <div className="mb-5">
      <ToolCall status={tool.status}>
        <ToolCall.Trigger>{tool.name}</ToolCall.Trigger>
        <ToolCall.Content>
          <div className="space-y-3">
            <ToolCall.Input code={tool.input} />
            <ToolCall.Output code={tool.output} />
            {tool.status === "failed" && (
              <Button variant="flat" color="default" size="sm" onClick={onRetry}>
                重试
              </Button>
            )}
          </div>
        </ToolCall.Content>
      </ToolCall>
    </div>
  );
}
