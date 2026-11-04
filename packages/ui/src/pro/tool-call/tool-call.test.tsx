import { isToolCallContentPresent } from "./presence";
import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ToolCall, type ToolCallData } from "../tool-call";
import { summarizeToolCalls } from "./summary";

const mixed: ToolCallData[] = [
  { id: "first", title: "读取实现", status: "completed" },
  { id: "second", title: "检查类型", status: "running" },
  { id: "third", title: "构建文档", status: "failed", summary: "缺少示例" },
  { id: "fourth", title: "检查安装", status: "cancelled" },
];

test("汇总保留并行、失败与取消，不把先完成的项重新排序", () => {
  const summary = summarizeToolCalls(mixed);
  expect(summary.total).toBe(4);
  expect(summary.counts).toEqual({ waiting: 0, running: 1, completed: 1, failed: 1, cancelled: 1 });
  expect(summary.text).toBe("运行中 1 · 失败 1 · 已取消 1");
  expect(mixed.map((call) => call.id)).toEqual(["first", "second", "third", "fourth"]);
  expect(summarizeToolCalls([]).total).toBe(0);
});

test("100 次调用默认收起，只有一个 live region，不渲染重型详情", () => {
  const calls = Array.from({ length: 100 }, (_, i): ToolCallData => ({
    id: String(i),
    title: `调用 ${i}`,
    status: "completed",
  }));
  let detailsRendered = 0;
  const html = renderToStaticMarkup(
    <ToolCall
      title="检查实现"
      status="completed"
      calls={calls}
      renderDetails={() => {
        detailsRendered += 1;
        return <pre>详细日志</pre>;
      }}
    />,
  );
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain("100 次调用");
  expect(html.match(/role="status"/g)).toHaveLength(1);
  expect(html).not.toContain("详细日志");
  expect(detailsRendered).toBe(0);
});

test("展开阶段只展示摘要行，终态不会抹去失败计数", () => {
  let detailsRendered = 0;
  const html = renderToStaticMarkup(
    <ToolCall
      title="检查结束"
      status="completed"
      calls={mixed}
      defaultOpen
      renderDetails={() => {
        detailsRendered += 1;
        return <p>输出</p>;
      }}
    />,
  );
  expect(html).toContain('aria-expanded="true"');
  expect(html).toContain("失败 1");
  expect(html).toContain("缺少示例");
  expect(detailsRendered).toBe(0);
  expect(html.indexOf("读取实现")).toBeLessThan(html.indexOf("检查类型"));
});

test("没有详情的调用与空阶段不产生空展开按钮", () => {
  const item = renderToStaticMarkup(<ToolCall.Item call={mixed[0]!} />);
  expect(item).not.toContain("<button");
  const disabledDetails = renderToStaticMarkup(
    <ToolCall.Item call={{ ...mixed[0]!, hasDetails: false }}>
      <p>不可见详情</p>
    </ToolCall.Item>,
  );
  expect(disabledDetails).not.toContain("<button");
  expect(disabledDetails).not.toContain("不可见详情");
  const empty = renderToStaticMarkup(<ToolCall title="等待调用" status="waiting" calls={[]} />);
  expect(empty).not.toContain("<button");
});

test("单次详情由真实内容组成，默认关闭且支持受控展开", () => {
  const closed = renderToStaticMarkup(
    <ToolCall.Item call={mixed[2]!}>
      <ul>
        <li>缺少源码引用</li>
      </ul>
    </ToolCall.Item>,
  );
  expect(closed).not.toContain("缺少源码引用");
  const opened = renderToStaticMarkup(
    <ToolCall.Item call={mixed[2]!} open>
      <ul>
        <li>缺少源码引用</li>
      </ul>
    </ToolCall.Item>,
  );
  expect(opened).toContain("<ul><li>缺少源码引用</li></ul>");
  expect(opened).not.toContain("language-json");
});

test("根 render 和函数样式使用 Primitive 实际展开状态", () => {
  const html = renderToStaticMarkup(
    <ToolCall
      title="检查"
      status="completed"
      calls={mixed}
      defaultOpen
      render={<section />}
      className={(state) => (state.open ? "expanded" : "collapsed")}
      style={(state) => ({ opacity: state.open ? 1 : 0.5 })}
    />,
  );
  expect(html).toStartWith("<section");
  expect(html).toContain("expanded");
  expect(html).toContain("opacity:1");
});

test("默认状态标记与行不引入 Badge 表面，禁用只作用于展开", () => {
  const html = renderToStaticMarkup(
    <ToolCall
      title="检查"
      status="running"
      calls={mixed}
      disabled
      actions={<button type="button">取消</button>}
    />,
  );
  expect(html).toContain('disabled=""');
  expect(html).toContain('data-status="running"');
  expect(html).not.toContain('data-slot="badge"');
  expect(html).toContain('<button type="button">取消</button>');
});

test("关闭到下一动画帧之间仍保留详情，直到退出完成才释放", () => {
  // Base UI defers ending until rAF: the first closed commit is still idle.
  const lifecycle = [
    { open: false, transitionStatus: undefined },
    { open: true, transitionStatus: "starting" as const },
    { open: true, transitionStatus: "idle" as const },
    { open: false, transitionStatus: "idle" as const },
    { open: false, transitionStatus: "ending" as const },
    { open: false, transitionStatus: undefined },
  ];
  expect(lifecycle.map(isToolCallContentPresent)).toEqual([false, true, true, true, true, false]);
});

test("打开动画中取消也不在退出测量前移除详情", () => {
  expect(isToolCallContentPresent({ open: false, transitionStatus: "starting" })).toBe(true);
  expect(isToolCallContentPresent({ open: true, transitionStatus: undefined })).toBe(true);
});
