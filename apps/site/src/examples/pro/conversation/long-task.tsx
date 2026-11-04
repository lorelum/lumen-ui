import { Conversation, type ConversationTurnData } from "@lorelum/lumen-ui/pro/conversation";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

const stages = ["读取源码", "核对契约", "运行检查", "复查结果"];
const turns: ConversationTurnData[] = [
  {
    id: "layout-check",
    label: "完整布局检查",
    messages: [
      {
        id: "request",
        from: "user",
        parts: [{ id: "request-text", type: "text", text: "检查布局、核对契约，并整理验证结论。" }],
      },
      {
        id: "response",
        from: "assistant",
        parts: [
          {
            id: "opening",
            type: "text",
            text: "这份本地示例包含四个阶段、一百次调用。工具阶段可以分别展开，正文保留在对应判断的位置。",
          },
          ...stages.flatMap((title, stage) => [
            {
              id: `summary-${stage}`,
              type: "reasoning" as const,
              title: `${title}的检查范围`,
              status: "completed" as const,
              summary: `本阶段聚焦${title}，将可核对的结果保留在具体调用中。`,
            },
            {
              id: `tools-${stage}`,
              type: "tools" as const,
              tools: {
                title,
                status: "completed" as const,
                calls: Array.from({ length: 25 }, (_, index) => ({
                  id: `${stage}-${index}`,
                  title: `${title} ${index + 1}`,
                  status: "completed" as const,
                  summary: "记录已核对，可展开查看本地示例结果",
                })),
                renderDetails: (call: { id: string; title: string }) => (
                  <CodeBlock
                    code={JSON.stringify({ check: call.title, result: "符合约定" }, null, 2)}
                    language="json"
                    showHeader={false}
                  />
                ),
              },
            },
            {
              id: `finding-${stage}`,
              type: "text" as const,
              text: `${title}已完成。下一阶段继续沿用这些依据，不移动已经发生的调用记录。`,
            },
          ]),
          {
            id: "result",
            type: "text",
            text: "**检查完成。** 这轮任务共包含 100 次调用；展开记录只影响阅读，不改写任务结果。",
          },
        ],
      },
    ],
  },
];
export default function ConversationLongTask() {
  return (
    <Conversation
      turns={turns}
      initialScroll="preserve"
      className="h-[32rem] w-full max-w-2xl flex-none"
    />
  );
}
