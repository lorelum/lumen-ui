import { expect, test } from "bun:test";
import { toolCallLabel } from "./label";
import { ToolCallIndicator } from "./indicator";
import { renderToStaticMarkup } from "react-dom/server";
import { ToolCall, type ToolCallData } from "../tool-call";
import { resolveToolCalls } from "./metadata";
import { summarizeToolCalls } from "./summary";
import { isToolCallContentPresent } from "./presence";

const read = (id: string, resources?: string[]): ToolCallData => ({
  id,
  toolName: "Read",
  status: "completed",
  metadata: { activity: { kind: "read", resources } },
});
const summarize = (calls: ToolCallData[]) => summarizeToolCalls(resolveToolCalls(calls));

test("只统计成功活动，参数流、等待、执行、失败和取消分别计数", () => {
  const calls: ToolCallData[] = [
    read("done", ["a.ts"]),
    ...(["input-streaming", "waiting", "running", "failed", "cancelled"] as const).map(
      (status) => ({ ...read(status, [status]), status }),
    ),
  ];
  const summary = summarize(calls);
  expect(summary.text).toBe("读取了 1 个文件");
  expect(summary.counts).toEqual({
    "input-streaming": 1,
    waiting: 1,
    running: 1,
    completed: 1,
    failed: 1,
    cancelled: 1,
  });
  expect(summary.statusText).toContain("接收参数 1 · 等待执行 1 · 执行中 1 · 失败 1 · 已取消 1");
});

test("同id的最新快照替换原项，不重计或移动首次位置", () => {
  const first: ToolCallData = {
    id: "a",
    toolName: "Read",
    status: "input-streaming",
    inputText: '{"path":',
  };
  const latest = { ...read("a", ["a.ts"]), output: "latest output" };
  const resolved = resolveToolCalls([first, read("b", ["b.ts"]), latest]);
  expect(resolved.map(({ call }) => call.id)).toEqual(["a", "b"]);
  expect(resolved[0]?.call.output).toBe("latest output");
  expect(summarizeToolCalls(resolved).total).toBe(2);
  expect(summarizeToolCalls(resolved).text).toBe("读取了 2 个文件");
});

test("批量读取按可靠资源去重，不把调用次数当文件数量", () => {
  const summary = summarize([read("batch", ["a.ts", "b.ts", "a.ts"]), read("repeat", ["a.ts"])]);
  expect(summary.total).toBe(2);
  expect(summary.text).toBe("读取了 2 个文件");
  expect(summarize([read("batch", ["a.ts", "b.ts"])]).text).toBe("读取了 2 个文件");
});

test("缺少数量退回调用计数，非法命令数量不伪造结果", () => {
  expect(summarize([read("known", ["a.ts"]), read("unknown")]).text).toBe(
    "完成了 2 次文件读取调用",
  );
  for (const count of [undefined, -1, Number.NaN, Infinity, 0.5]) {
    expect(
      summarize([
        {
          id: "shell",
          toolName: "Shell",
          status: "completed",
          metadata: { activity: { kind: "command", count } },
        },
      ]).text,
    ).toBe("完成了 1 次命令调用");
  }
  expect(
    summarize([
      {
        id: "shell",
        toolName: "Shell",
        status: "completed",
        metadata: { activity: { kind: "command", count: 3 } },
      },
    ]).text,
  ).toBe("运行了 3 个命令");
});

test("集成按显式名称聚合，未知工具保留原名而不猜类别", () => {
  const summary = summarize([
    {
      id: "docs-1",
      toolName: "resolve-library-id",
      status: "completed",
      metadata: { integration: "Context7" },
    },
    {
      id: "docs-2",
      toolName: "query-docs",
      status: "completed",
      metadata: { integration: "Context7" },
    },
    { id: "read", toolName: "Read", status: "completed" },
  ]);
  expect(summary.text).toBe("使用了 Context7 集成，调用了 Read");
  expect(summary.text).not.toContain("文件");
});

test("没有成功记录时使用中性活动名，不宣称已执行成功", () => {
  const call = { ...read("stream", ["a.ts"]), status: "input-streaming" as const };
  expect(summarize([call]).text).toBe("读取文件");
  expect(summarize([call]).statusText).toBe("接收参数 1");
  expect(summarize([]).text).toBe("暂无工具调用");
});

test("metadata适配只接收最新原始记录，显式返回优先于自带metadata", () => {
  const values: string[] = [];
  const call: ToolCallData<{ path: string }> = {
    id: "a",
    toolName: "Read",
    status: "completed",
    input: { path: "a.ts" },
  };
  const resolved = resolveToolCalls([call, { ...call, input: { path: "b.ts" } }], (value) => {
    values.push(value.input!.path);
    return {
      target: value.input?.path,
      activity: { kind: "read", resources: [value.input!.path] },
    };
  });
  expect(values).toEqual(["b.ts"]);
  expect(resolved[0]?.metadata.target).toBe("b.ts");
});

test("100次调用默认收起，只有一个live region，不挂载详情", () => {
  const calls = Array.from({ length: 100 }, (_, i) => read(String(i), [`${i}.ts`]));
  let renders = 0;
  const html = renderToStaticMarkup(
    <ToolCall
      calls={calls}
      renderDetails={() => {
        renders += 1;
        return <pre>详细日志</pre>;
      }}
    />,
  );
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain("读取了 100 个文件");
  expect(html).not.toContain("100 次调用");
  expect(html.match(/role="status"/g)).toHaveLength(1);
  expect(html).not.toContain("详细日志");
  expect(renders).toBe(0);
});

test("失败调用保持单行，不自动追加错误说明", () => {
  let renders = 0;
  const html = renderToStaticMarkup(
    <ToolCall
      defaultOpen
      calls={[
        {
          ...read("a", ["a.ts"]),
          status: "failed",
          error: "文件不存在",
          metadata: { target: "a.ts" },
        },
      ]}
      renderDetails={() => {
        renders += 1;
        return <p>结果</p>;
      }}
    />,
  );
  expect(html).toContain("Read");
  expect(html).toContain("a.ts");
  expect(html).not.toContain("文件不存在");
  expect(html).toContain("失败 1");
  expect(renders).toBe(0);
});

test("单次详情泛型保留完整输入输出，不要求查找id或JSON序列化", () => {
  const call = {
    id: "read",
    toolName: "Read",
    status: "completed" as const,
    input: { path: "a.ts" },
    output: { text: "file contents" },
  };
  const html = renderToStaticMarkup(
    <ToolCall.Item
      call={call}
      open
      getMetadata={(value) => ({ target: value.input.path })}
      renderDetails={(value) => <p>{value.output.text}</p>}
    />,
  );
  expect(html).toContain("file contents");
  expect(html).not.toContain("language-json");
  expect(html).toContain("a.ts");
});

test("静态项、无详情项和空组不会制造空详情按钮", () => {
  expect(renderToStaticMarkup(<ToolCall.Item call={read("a")} />)).not.toContain("<button");
  const hidden = renderToStaticMarkup(
    <ToolCall.Item call={{ ...read("a"), metadata: { hasDetails: false } }} open>
      <p>隐藏内容</p>
    </ToolCall.Item>,
  );
  expect(hidden).not.toContain("<button");
  expect(hidden).not.toContain("隐藏内容");
  expect(renderToStaticMarkup(<ToolCall calls={[]} />)).not.toContain("<button");
});

test("手工摘要覆盖不隐藏失败计数，根render与函数样式保留", () => {
  const html = renderToStaticMarkup(
    <ToolCall
      calls={[{ ...read("a"), status: "failed" }]}
      summary="原始记录"
      defaultOpen
      render={<section />}
      className={(state) => (state.open ? "expanded" : "collapsed")}
      style={(state) => ({ opacity: state.open ? 1 : 0.5 })}
    />,
  );
  expect(html).toStartWith("<section");
  expect(html).toContain("expanded");
  expect(html).toContain("opacity:1");
  expect(html).toContain("原始记录");
  expect(html).toContain("失败 1");
});

test("默认行不引入Badge，禁用只作用于展开", () => {
  const html = renderToStaticMarkup(
    <ToolCall
      calls={[{ ...read("a"), status: "running" }]}
      disabled
      actions={<button type="button">复制记录</button>}
    />,
  );
  expect(html).toContain('disabled=""');
  expect(html).not.toContain('data-slot="badge"');
  expect(html).toContain('<button type="button">复制记录</button>');
});

test("关闭首帧idle以及随后ending持续保留详情，退出完成才释放", () => {
  const lifecycle = [
    { open: false, transitionStatus: undefined },
    { open: true, transitionStatus: "starting" as const },
    { open: true, transitionStatus: "idle" as const },
    { open: false, transitionStatus: "idle" as const },
    { open: false, transitionStatus: "ending" as const },
    { open: false, transitionStatus: undefined },
  ];
  expect(lifecycle.map(isToolCallContentPresent)).toEqual([false, true, true, true, true, false]);
  expect(isToolCallContentPresent({ open: false, transitionStatus: "starting" })).toBe(true);
});

test("全部成功时不重复显示调用总数与完成尾缀，失败状态仍保留", () => {
  const completed = read("done", ["a.ts"]);
  expect(summarize([completed]).statusText).toBe("");
  expect(summarize([completed]).total).toBe(1);
  expect(summarize([completed, { ...read("failed", ["b.ts"]), status: "failed" }]).statusText).toBe(
    "失败 1",
  );
});

test("成功状态只保留可访问说明，不添加对勾；失败仍有可见提示", () => {
  const completed = renderToStaticMarkup(<ToolCallIndicator status="completed" />);
  expect(completed).toContain("已完成");
  expect(completed).not.toContain("<svg");
  const failed = renderToStaticMarkup(<ToolCallIndicator status="failed" />);
  expect(failed).toContain("失败");
  expect(failed).toContain("<svg");
});

test("只有真正执行中的工具与组摘要启用Shimmer，单项不叠加载图标", () => {
  for (const status of [
    "input-streaming",
    "waiting",
    "running",
    "completed",
    "failed",
    "cancelled",
  ] as const) {
    const item = { ...read("a", ["a.ts"]), status, metadata: { target: "a.ts" } };
    const html = renderToStaticMarkup(<ToolCall.Item call={item} />);
    expect(html.includes('data-active=""')).toBe(status === "running");
    expect(html).not.toContain('data-slot="spinner"');
    const group = renderToStaticMarkup(<ToolCall calls={[item]} />);
    expect(group.includes('data-active=""')).toBe(status === "running");
  }
  const running = renderToStaticMarkup(<ToolCallIndicator status="running" />);
  expect(running).toContain("执行中");
  expect(running).not.toContain("<svg");
});

test("名称与长命令共用一条Shimmer，完整文本保留供展开和标题使用", () => {
  const command =
    "bun run typecheck --filter @lorelum/lumen-ui --filter @lumen-ui/playground --filter @lumen-ui/site --pretty false --noErrorTruncation";
  const html = renderToStaticMarkup(
    <ToolCall.Item
      call={{ id: "long", toolName: "Bash", status: "running", metadata: { target: command } }}
      renderDetails={() => <pre>{command}</pre>}
      defaultOpen
    />,
  );
  expect(html.match(/data-slot="shimmer"/g)).toHaveLength(1);
  expect(html).toContain(`Bash\u2002${command}`);
  expect(html).toContain(`<pre>${command}</pre>`);
});

test("耗时来自宿主，运行和结束更新同一条说明，未知和等待不推测时间", () => {
  const call = { id: "sleep", toolName: "Bash", status: "running" as const, durationMs: 8000 };
  expect(toolCallLabel(call, { target: "sleep 10s" })).toBe("Bash\u2002sleep 10s\u2002已运行 8 秒");
  expect(toolCallLabel({ ...call, status: "completed", durationMs: 10000 }, {})).toBe(
    "Bash\u2002用时 10 秒",
  );
  for (const durationMs of [undefined, -1, NaN, Infinity])
    expect(toolCallLabel({ ...call, durationMs }, {})).toBe("Bash");
  expect(toolCallLabel({ ...call, durationMs: 0 }, {})).toContain("已运行 0 秒");
  expect(toolCallLabel({ ...call, status: "waiting" }, {})).toBe("Bash");
});

test("label slot preserves typed payload and wraps one default shimmer", () => {
  const call = { ...read("label"), status: "running" as const, input: { path: "app.ts" } };
  const renderLabel = (value: typeof call, label: React.ReactNode) => (
    <span data-path={value.input.path}>
      {label}
      <span>+2 −1</span>
    </span>
  );
  const item = renderToStaticMarkup(<ToolCall.Item call={call} renderLabel={renderLabel} />);
  expect(item).toContain('data-path="app.ts"');
  expect(item).toContain("+2 −1");
  expect(item.match(/data-slot="shimmer"/g)).toHaveLength(1);
  const group = renderToStaticMarkup(
    <ToolCall defaultOpen calls={[call]} renderLabel={renderLabel} />,
  );
  expect(group).toContain('data-path="app.ts"');
  expect(group).not.toContain("renderLabel");
});

test("target slot only decorates target, forwards through group, and disables native title", () => {
  const call = { ...read("target"), durationMs: 1000, metadata: { target: "app.ts" } };
  const renderTarget = (_call: typeof call, target: string) => <span data-target>{target}</span>;
  const item = renderToStaticMarkup(<ToolCall.Item call={call} renderTarget={renderTarget} />);
  expect(item).toContain('<span data-target="true">app.ts</span>');
  expect(item).toContain("Read");
  expect(item).toContain("用时 1 秒");
  expect(item).not.toMatch(/\stitle=/);
  expect(item.match(/data-slot="shimmer"/g)).toHaveLength(1);
  const group = renderToStaticMarkup(
    <ToolCall calls={[call]} defaultOpen renderTarget={renderTarget} />,
  );
  expect(group).toContain('<span data-target="true">app.ts</span>');
});
