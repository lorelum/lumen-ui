import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

const calls: ToolCallData<{ query: string }, string>[] = [
  {
    id: "search-1",
    toolName: "WebSearch",
    status: "failed",
    input: { query: "CSS scroll anchoring" },
    error: "搜索请求超时",
    output: "Request timed out",
  },
  {
    id: "search-2",
    toolName: "WebSearch",
    status: "running",
    input: { query: "CSS scroll anchoring" },
  },
];
export default function ToolCallFailure() {
  return (
    <ToolCall
      className="w-full min-w-0 max-w-xl"
      calls={calls}
      defaultOpen
      getMetadata={(call) => ({
        target: call.input?.query,
        activity: { kind: "web-search", count: 1 },
      })}
      renderDetails={(call) => (
        <CodeBlock language="text" code={call.output ?? "等待搜索结果"} showHeader={false} />
      )}
    />
  );
}
