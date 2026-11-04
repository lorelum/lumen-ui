import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
const calls: ToolCallData[] = [
  {
    id: "docs-1",
    toolName: "resolve-library-id",
    status: "completed",
    input: { query: "React" },
    metadata: { integration: "Context7", target: "React" },
  },
  {
    id: "docs-2",
    toolName: "query-docs",
    status: "completed",
    input: { libraryId: "/facebook/react" },
    metadata: { integration: "Context7", target: "/facebook/react" },
  },
  {
    id: "read-batch",
    toolName: "ReadMany",
    status: "completed",
    input: { paths: ["a.ts", "b.ts"] },
    metadata: { activity: { kind: "read", resources: ["a.ts", "b.ts"] }, target: "a.ts、b.ts" },
  },
  {
    id: "read-again",
    toolName: "Read",
    status: "completed",
    input: { path: "a.ts" },
    metadata: { activity: { kind: "read", resources: ["a.ts"] }, target: "a.ts" },
  },
  { id: "unknown", toolName: "custom_transform", status: "completed" },
];
export default function ToolCallIntegrations() {
  return <ToolCall className="w-full min-w-0 max-w-xl" calls={calls} />;
}
