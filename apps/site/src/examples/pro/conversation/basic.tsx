import { Conversation, type ConversationTurnData } from "@lorelum/lumen-ui/pro/conversation";

const turns: ConversationTurnData[] = [
  {
    id: "review-navigation",
    label: "核对导航行为",
    messages: [
      {
        id: "request",
        from: "user",
        parts: [{ id: "request-text", type: "text", text: "核对任务切换后的导航行为。" }],
      },
      {
        id: "answer",
        from: "assistant",
        parts: [
          { id: "opening", type: "text", text: "先核对选中项和页头标题，再检查切换后的阅读位置。" },
          {
            id: "summary",
            type: "reasoning",
            title: "检查范围",
            status: "completed",
            summary: "以同一份任务标识核对侧栏与页头，避免两个区域各自保存选中状态。",
          },
          {
            id: "inspection",
            type: "tools",
            tools: {
              title: "读取导航与页头",
              status: "completed",
              calls: [
                {
                  id: "navigation",
                  title: "读取 AgentNavigation.tsx",
                  status: "completed",
                  summary: "选中项来自当前任务",
                },
                {
                  id: "header",
                  title: "读取 AgentHeader.tsx",
                  status: "completed",
                  summary: "标题来自同一任务",
                },
              ],
              renderDetails: (call) => <p>{call.summary}</p>,
            },
          },
          {
            id: "result",
            type: "text",
            text: "导航和标题共享任务状态。接下来应核对较早记录插入时是否保留阅读位置。",
          },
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
      className="h-96 w-full max-w-2xl flex-none"
    />
  );
}
