import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Reasoning, type ReasoningStatus } from "../reasoning";
import { getReasoningPresentation } from "./presentation";

test("原文默认 Thinking，单行预览使用实际全文而非生成摘要", () => {
  const text = "先核对源码。\n\n" + "这段原文不会被字符截断。".repeat(40);
  const normal = getReasoningPresentation({ type: "raw", text, status: "streaming" });
  const preview = getReasoningPresentation({
    type: "raw",
    text,
    preview: "text",
    status: "streaming",
  });
  expect(normal.label).toBe("Thinking");
  expect(preview.label).toBe(text);
  expect(preview.text).toBe(text);
  const html = renderToStaticMarkup(
    <Reasoning type="raw" text={text} preview="text" status="streaming" open />,
  );
  expect(html).toContain('data-slot="shimmer"');
  expect(html).toContain('data-streaming="true"');
  expect(html).toContain('aria-expanded="true"');
  expect(html).toContain("这段原文不会被字符截断。");
});

test("模型摘要只有标题时没有空按钮、箭头或面板，有正文才可展开", () => {
  const title = "Running final source lint";
  const heading = renderToStaticMarkup(<Reasoning type="summary" title={title} status="running" />);
  expect(heading).toContain(title);
  expect(heading).toContain('data-slot="shimmer"');
  expect(heading).not.toContain("<button");
  expect(heading).not.toContain("aria-expanded");
  const body = renderToStaticMarkup(
    <Reasoning
      type="summary"
      title={title}
      text="Checking imports and source types."
      status="running"
      open
    />,
  );
  expect(body).toContain('aria-expanded="true"');
  expect(body).toContain("Checking imports and source types.");
  expect(body).not.toContain('data-streaming="true"');
});

test("等待、完成、失败与取消不运行光效，已有内容继续可读", () => {
  const statuses: ReasoningStatus[] = ["waiting", "completed", "failed", "cancelled"];
  for (const status of statuses) {
    const html = renderToStaticMarkup(
      <Reasoning type="raw" text="已经收到的原文" status={status} open />,
    );
    expect(html).not.toContain('data-slot="shimmer"');
    expect(html).toContain("已经收到的原文");
    expect(html).toContain('aria-expanded="true"');
  }
  const waiting = getReasoningPresentation({ type: "raw", text: "", status: "waiting" });
  expect(waiting.label).toBe("等待思考");
  expect(waiting.hasBody).toBe(false);
  expect(
    renderToStaticMarkup(<Reasoning type="raw" text={" \n "} status="streaming" />),
  ).not.toContain("<button");
});

test("完成耗时只来自宿主，未知与零值分开，摘要标题仍保留", () => {
  const base = {
    type: "summary" as const,
    title: "Waiting for push trace",
    status: "completed" as const,
  };
  expect(getReasoningPresentation(base).label).toBe("思考完成");
  expect(getReasoningPresentation({ ...base, durationMs: 0 }).label).toBe("思考了 0 秒");
  expect(getReasoningPresentation({ ...base, durationMs: 2400 }).label).toBe("思考了 2.4 秒");
  expect(getReasoningPresentation({ ...base, durationMs: 2400 }).secondary).toBe(base.title);
  const completed = renderToStaticMarkup(<Reasoning {...base} durationMs={2400} />);
  expect(completed).toContain(base.title);
  expect(completed).toContain("思考了 2.4 秒");
  expect(completed).not.toContain("<button");
});
