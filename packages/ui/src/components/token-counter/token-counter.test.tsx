import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { TokenCounter } from "../token-counter";

function render(value: number, limit?: number) {
  return renderToStaticMarkup(
    <TokenCounter value={value} limit={limit} estimated>
      <TokenCounter.Value />
      <TokenCounter.Meter />
      <TokenCounter.Remaining />
    </TokenCounter>,
  );
}

test("未知上限与零预算不生成虚构的百分比", () => {
  expect(render(120)).toContain("上限未知");
  expect(render(120)).not.toContain('role="progressbar"');
  expect(render(0, 0)).toContain("已达上限");
  expect(render(0, 0)).not.toContain('role="progressbar"');
  expect(render(120, 0)).toContain("超出 120 tokens");
});

test("阈值与超限保留真实计数和估算说明", () => {
  expect(render(79, 100)).toContain('data-state="normal"');
  expect(render(80, 100)).toContain("接近上限");
  const html = render(120, 100);
  expect(html).toContain("估算用量 120 tokens");
  expect(html).toContain("超出 20 tokens");
  expect(html).toContain('aria-valuenow="100"');
});

test("紧凑可见数字不损失可访问计数", () => {
  const html = renderToStaticMarkup(
    <TokenCounter
      value={12400}
      locale="en-US"
      numberFormat={{ notation: "compact", maximumFractionDigits: 1 }}
    />,
  );
  expect(html).toContain("12.4K");
  expect(html).toContain("实测用量 12,400 tokens");
});
