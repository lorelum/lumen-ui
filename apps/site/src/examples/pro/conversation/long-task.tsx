import {
  Conversation,
  type ConversationPart,
  type ConversationTurnData,
} from "@lorelum/lumen-ui/pro/conversation";
import type { ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

type ReadCall = ToolCallData & { path: string; code: string };
const sections = ["navigation", "messages", "composer", "inspector"];
const parts: ConversationPart<ReadCall>[] = sections.flatMap((section, batch) => [
  {
    id: `thinking-${section}`,
    type: "reasoning",
    reasoning: {
      type: "summary",
      title: `Reviewing ${section} source files`,
      status: "completed",
      durationMs: 1800 + batch * 200,
    },
  },
  ...Array.from({ length: 25 }, (_, index): ConversationPart<ReadCall> => ({
    id: `${section}-${index}`,
    type: "tool",
    call: {
      id: `call-${section}-${index}`,
      toolName: "read_file",
      status: "completed",
      path: `src/${section}/item-${index + 1}.ts`,
      code: `export const section = "${section}";\nexport const item = ${index + 1};`,
    },
  })),
  {
    id: `finding-${section}`,
    type: "text",
    text: `${section} 的示例源码已读取，继续检查下一部分。`,
  },
]);
const turns: ConversationTurnData<ReadCall>[] = [
  {
    id: "source-review",
    label: "完整源码检查",
    messages: [
      {
        id: "request",
        from: "user",
        parts: [{ id: "request-text", type: "text", text: "检查导航、消息、输入与检查器的实现。" }],
      },
      {
        id: "answer",
        from: "assistant",
        parts: [
          { id: "start", type: "text", text: "这份本地记录包含四批调用，每批读取 25 个示例文件。" },
          ...parts,
          {
            id: "result",
            type: "text",
            text: "**检查完成。** 共 100 次独立调用；展开记录可以查看各自读取的源码。",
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
      className="h-[32rem] w-full min-w-0 max-w-2xl flex-none"
      toolCallProps={{
        getMetadata: (call) => ({
          target: call.path,
          activity: { kind: "read", resources: [call.path] },
        }),
        renderDetails: (call) => (
          <CodeBlock code={call.code} language="typescript" showHeader={false} />
        ),
      }}
    />
  );
}
