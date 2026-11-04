import { Conversation, type ConversationTurnData } from "@lorelum/lumen-ui/pro/conversation";
import type { ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

type ReadCall = ToolCallData & { path: string; code: string };
const turns: ConversationTurnData<ReadCall>[] = [
  {
    id: "navigation",
    label: "核对导航状态",
    messages: [
      {
        id: "request",
        from: "user",
        parts: [{ id: "request-text", type: "text", text: "核对任务导航和页头标题。" }],
      },
      {
        id: "answer",
        from: "assistant",
        parts: [
          { id: "start", type: "text", text: "先读取两个组件，检查它们是否使用同一份任务状态。" },
          {
            id: "read-navigation",
            type: "tool",
            call: {
              id: "navigation-call",
              toolName: "read_file",
              status: "completed",
              path: "AgentNavigation.tsx",
              code: "<Sidebar.Item active={task.id === currentTaskId}>\n  {task.title}\n</Sidebar.Item>",
            },
          },
          {
            id: "read-header",
            type: "tool",
            call: {
              id: "header-call",
              toolName: "read_file",
              status: "completed",
              path: "AgentHeader.tsx",
              code: "<PageHeader.Title>{currentTask.title}</PageHeader.Title>",
            },
          },
          { id: "result", type: "text", text: "导航和页头均读取当前任务，切换时应一起更新。" },
        ],
      },
    ],
  },
];
export default function ConversationBasic() {
  return (
    <Conversation
      turns={turns}
      initialScroll="preserve"
      className="h-96 w-full min-w-0 max-w-2xl flex-none"
      toolCallProps={{
        getMetadata: (call) => ({
          target: call.path,
          activity: { kind: "read", resources: [call.path] },
        }),
        renderDetails: (call) => <CodeBlock code={call.code} language="tsx" showHeader={false} />,
      }}
    />
  );
}
