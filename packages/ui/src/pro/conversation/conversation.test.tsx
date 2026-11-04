import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Conversation, type ConversationTurnData } from "../conversation";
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
            title: "公开范围",
            status: "completed",
            summary: "只核对相关文件",
          },
          {
            id: "tools",
            type: "tools",
            tools: {
              title: "检查实现",
              status: "completed",
              calls: Array.from({ length: 100 }, (_, index) => ({
                id: `call-${index}`,
                title: `读取文件 ${index}`,
                status: "completed",
              })),
            },
          },
          { id: "middle", type: "text", text: "中间结论" },
          { id: "custom", type: "custom", content: <button type="button">查看来源</button> },
          { id: "end", type: "text", text: "最终答复" },
        ],
      },
    ],
  },
];

test("完整入口按发生顺序组合正文、公开摘要、百次工具和业务内容", () => {
  const html = renderToStaticMarkup(<Conversation turns={turns} />);
  const markers = ["开始检查", "公开范围", "检查实现", "中间结论", "查看来源", "最终答复"];
  for (let index = 1; index < markers.length; index++)
    expect(html.indexOf(markers[index - 1]!)).toBeLessThan(html.indexOf(markers[index]!));
  expect(html).toContain("100 次调用");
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
  const closed = renderToStaticMarkup(
    <Reasoning title="公开摘要" status="running">
      公开内容
    </Reasoning>,
  );
  expect(closed).toContain('aria-expanded="false"');
  expect(closed).not.toContain('data-slot="badge"');
  const open = renderToStaticMarkup(
    <Reasoning title="公开摘要" status="completed" open durationMs={0}>
      公开内容
    </Reasoning>,
  );
  expect(open).toContain('aria-expanded="true"');
  expect(open).toContain("公开内容");
  expect(open).toContain("0 毫秒");
});
