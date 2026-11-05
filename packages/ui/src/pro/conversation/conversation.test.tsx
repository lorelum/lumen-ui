import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Conversation,
  type ConversationTurnData,
  type ConversationMessageData,
} from "../conversation";
import { Reasoning } from "../reasoning";

const turns: ConversationTurnData[] = [
  {
    id: "review",
    label: "检查任务",
    messages: [
      { id: "user", from: "user", parts: [{ id: "prompt", type: "text", text: "请检查" }] },
      {
        id: "assistant",
        from: "assistant",
        parts: [
          { id: "intro", type: "text", text: "开始检查" },
          {
            id: "summary",
            type: "reasoning",
            reasoning: {
              type: "summary",
              title: "检查范围",
              status: "completed",
              text: "只核对相关文件",
            },
          },
          ...Array.from({ length: 100 }, (_, index) => ({
            id: `tool-${index}`,
            type: "tool" as const,
            call: {
              id: `call-${index}`,
              toolName: "read_file",
              status: "completed" as const,
              metadata: { activity: { kind: "read" as const, resources: [`file-${index}.tsx`] } },
            },
          })),
          { id: "middle", type: "text", text: "中间结论" },
          { id: "custom", type: "custom", content: <button type="button">查看来源</button> },
          { id: "end", type: "text", text: "最终答复" },
        ],
      },
    ],
  },
];

test("完整入口按发生顺序组合正文、Thinking、百次工具和业务内容", () => {
  const html = renderToStaticMarkup(<Conversation turns={turns} />);
  const markers = ["开始检查", "检查范围", "读取了 100 个文件", "中间结论", "查看来源", "最终答复"];
  for (let index = 1; index < markers.length; index++)
    expect(html.indexOf(markers[index - 1]!)).toBeLessThan(html.indexOf(markers[index]!));
  expect(html).not.toContain("100 次调用");
  expect(html).toContain('aria-label="检查任务"');
  expect(html.match(/data-variant="bubble"/g)).toHaveLength(1);
  expect(html.match(/aria-label="复制消息"/g)).toHaveLength(1);
});

test("custom-only 消息没有伪造正文复制，null 可显式隐藏默认动作", () => {
  const html = renderToStaticMarkup(
    <Conversation
      turns={[
        {
          id: "only",
          label: "自定义内容",
          messages: [
            {
              id: "custom",
              from: "assistant",
              parts: [{ id: "node", type: "custom", content: <p>操作结果</p> }],
            },
            {
              id: "hidden",
              from: "assistant",
              actions: null,
              parts: [{ id: "text", type: "text", text: "无需复制" }],
            },
          ],
        },
      ]}
    />,
  );
  expect(html).toContain("操作结果");
  expect(html).not.toContain('aria-label="复制消息"');
});

test("Reasoning 默认收起，受控展开与结束状态独立，零耗时有效", () => {
  const closed = renderToStaticMarkup(<Reasoning type="raw" text="公开内容" status="running" />);
  expect(closed).toContain('aria-expanded="false"');
  expect(closed).not.toContain('data-slot="badge"');
  const open = renderToStaticMarkup(
    <Reasoning type="raw" text="公开内容" status="completed" open durationMs={0} />,
  );
  expect(open).toContain('aria-expanded="true"');
  expect(open).toContain("公开内容");
  expect(open).toContain("思考了 0 秒");
});

test("隐藏Thinking保留正文与压缩事件，单项模式不出现重复快照", () => {
  const call = { id: "read", toolName: "Read", status: "running" as const };
  const messages: ConversationMessageData[] = [
    {
      id: "assistant",
      from: "assistant" as const,
      parts: [
        {
          id: "think",
          type: "reasoning" as const,
          reasoning: { type: "summary" as const, title: "不可见标题", status: "running" as const },
        },
        { id: "first", type: "tool" as const, call },
        { id: "update", type: "tool" as const, call: { ...call, status: "completed" as const } },
        { id: "compact", type: "compaction" as const, status: "running" as const },
        { id: "answer", type: "text" as const, text: "正文仍然保留" },
      ],
    },
  ];
  const html = renderToStaticMarkup(
    <Conversation
      turns={[{ id: "turn", label: "压缩过程", messages }]}
      reasoningDisplay="hidden"
      toolDisplay="individual"
    />,
  );
  expect(html).not.toContain("不可见标题");
  expect(html).toContain("正在压缩…");
  expect(html).toContain("正文仍然保留");
  expect(html.match(/data-slot="tool-call-item"/g)).toHaveLength(1);
  expect(html).toContain('data-status="completed"');
  expect(renderToStaticMarkup(<Conversation.Compaction status="completed" />)).toContain(
    "上下文已压缩",
  );
  expect(renderToStaticMarkup(<Conversation.Compaction status="failed" />)).toContain(
    "上下文压缩失败",
  );
});

test("individual tools receive the shared label slot", () => {
  const html = renderToStaticMarkup(
    <Conversation
      turns={[
        {
          id: "t",
          label: "任务",
          messages: [
            {
              id: "m",
              from: "assistant",
              parts: [
                {
                  id: "p",
                  type: "tool",
                  call: {
                    id: "c",
                    toolName: "Read",
                    status: "running",
                    metadata: { target: "app.ts" },
                  },
                },
              ],
            },
          ],
        },
      ]}
      toolDisplay="individual"
      toolCallProps={{
        renderLabel: (call, label) => <span data-call={call.id}>{label}</span>,
        renderTarget: (_call, target) => <span data-target>{target}</span>,
      }}
    />,
  );
  expect(html).toContain('data-call="c"');
  expect(html).toContain('<span data-target="true">app.ts</span>');
  expect(html.match(/data-slot="shimmer"/g)).toHaveLength(1);
});
