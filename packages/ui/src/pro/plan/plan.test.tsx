import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Plan, type PlanStepData } from "../plan";
import { summarizePlan } from "./summary";
const steps: PlanStepData[] = [
  { id: "read", title: "读取记录", status: "completed", description: "已核对文件来源。" },
  { id: "write", title: "整理摘要", status: "running", description: "保留用户可见变化。" },
  { id: "verify", title: "核对交付", status: "waiting", description: "检查安装入口。" },
];

test("空计划与等待步骤不虚构完成或当前执行项", () => {
  expect(summarizePlan([])).toMatchObject({
    total: 0,
    text: "暂无步骤",
    current: undefined,
    indicator: undefined,
  });
  const waiting = summarizePlan(steps.map((step) => ({ ...step, status: "waiting" })));
  expect(waiting.text).toBe("3 项等待");
  expect(waiting.current).toBeUndefined();
});

test("完成项按数量展示，不转成耗时百分比", () => {
  const summary = summarizePlan(steps);
  expect(summary.text).toBe("已完成 1/3 项");
  expect(summary.current).toBe("正在：整理摘要");
  expect(summary.text).not.toContain("%");
  expect(summarizePlan(steps.map((step) => ({ ...step, status: "completed" }))).text).toBe(
    "已完成 3 项",
  );
});

test("并行与失败同时存在，按输入顺序找到运行标题", () => {
  const concurrent: PlanStepData[] = [
    ...steps,
    { id: "install", title: "核对安装", status: "running" },
    { id: "build", title: "构建文档", status: "failed" },
  ];
  const summary = summarizePlan(concurrent);
  expect(summary.current).toBe("正在：整理摘要 · 另有 1 项进行中");
  expect(summary.text).toContain("失败 1 项");
  expect(summary.counts.running).toBe(2);
  expect(concurrent.map((step) => step.id)).toEqual([
    "read",
    "write",
    "verify",
    "install",
    "build",
  ]);
});

test("等待和取消不计为完成，也不冒充下一步", () => {
  const snapshot: PlanStepData[] = [
    { ...steps[0]! },
    { ...steps[1]!, status: "cancelled" },
    { ...steps[2]! },
  ];
  const summary = summarizePlan(snapshot);
  expect(summary.text).toBe("已完成 1/3 项 · 已取消 1 项 · 等待 1 项");
  expect(summary.current).toBeUndefined();
  expect(summarizePlan(snapshot.map((step) => ({ ...step, status: "cancelled" }))).text).toBe(
    "已取消 3 项",
  );
});

test("默认收起仍显示当前步骤，详情不挂载且只有一个live region", () => {
  const html = renderToStaticMarkup(<Plan title="发布计划" steps={steps} />);
  expect(html).toContain('aria-expanded="false"');
  expect(html).toContain("正在：整理摘要");
  expect(html).not.toContain("已核对文件来源。");
  expect(html).not.toContain('role="progressbar"');
  expect(html).not.toContain('data-slot="card"');
  expect(html).not.toContain('data-slot="badge"');
  expect(html.match(/role="status"/g)).toHaveLength(1);
});

test("展开的步骤是静态有序列表，完成更新不覆盖受控展开", () => {
  const complete = steps.map((step) => ({ ...step, status: "completed" as const }));
  const html = renderToStaticMarkup(<Plan title="发布计划" steps={complete} open />);
  expect(html).toContain('aria-expanded="true"');
  expect(html).toContain("已完成 3 项");
  expect(html).toContain("<ol");
  expect(html.match(/data-slot="plan-step"/g)).toHaveLength(3);
  expect(html).toContain("已核对文件来源。");
  expect(html).not.toContain('role="checkbox"');
  expect(html.match(/<button\b/g)).toHaveLength(1);
});

test("空计划没有空触发器，调整说明和独立动作仍可展示", () => {
  const html = renderToStaticMarkup(
    <Plan
      title="待整理"
      steps={[]}
      updateNote="准备重新安排步骤"
      actions={<button type="button">调整</button>}
    />,
  );
  expect(html).toContain("暂无步骤");
  expect(html).toContain("准备重新安排步骤");
  expect(html).not.toContain("aria-expanded");
  expect(html.match(/<button\b/g)).toHaveLength(1);
});

test("render、函数样式与禁用保留真实根语义", () => {
  const html = renderToStaticMarkup(
    <Plan
      title="发布计划"
      steps={steps}
      disabled
      open
      render={<section />}
      className={(state) => (state.open ? "expanded" : "collapsed")}
      style={(state) => ({ opacity: state.disabled ? 0.7 : 1 })}
    />,
  );
  expect(html).toStartWith("<section");
  expect(html).toContain("expanded");
  expect(html).toContain("opacity:0.7");
  expect(html).toContain('disabled=""');
});
