import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { CircularProgress, Progress, ProgressIndicator, ProgressTrack } from "../progress";

function count(html: string, slot: string) {
  return html.split(`data-slot="${slot}"`).length - 1;
}

test("默认组合与显式组合都只生成一条轨道和一个进度段", () => {
  const basic = renderToStaticMarkup(<Progress value={60} aria-label="上传" />);
  const custom = renderToStaticMarkup(
    <Progress value={60} aria-label="上传">
      <ProgressTrack material="panel">
        <ProgressIndicator material="balanced" />
      </ProgressTrack>
    </Progress>,
  );
  for (const html of [basic, custom]) {
    expect(count(html, "progress-track")).toBe(1);
    expect(count(html, "progress-indicator")).toBe(1);
  }
  expect(
    count(renderToStaticMarkup(<Progress value={60} children={null} />), "progress-track"),
  ).toBe(0);
});

test("自定义进度段保留状态回调和实例样式，不覆盖 Base UI 百分比宽度", () => {
  const html = renderToStaticMarkup(
    <Progress value={60} color="primary">
      <ProgressTrack>
        <ProgressIndicator
          material={{ preset: "balanced", tint: "var(--custom)" }}
          className={(state) => `status-${state.status}`}
          style={() => ({ opacity: 0.8 })}
        />
      </ProgressTrack>
    </Progress>,
  );
  expect(html).toContain("status-progressing");
  expect(html).toContain("--lumen-tint:var(--custom)");
  expect(html).toContain("opacity:0.8");
  expect(html).toContain("width:60%");
});

test("圆形进度复用 Base UI 的范围归一化，零值隐藏圆弧", () => {
  const html = renderToStaticMarkup(
    <CircularProgress value={250} max={500} showValue aria-label="导入" />,
  );
  expect(html).toContain('aria-valuenow="250"');
  expect(html).toContain('stroke-dashoffset="50"');
  expect(html).toContain("50%");
  const empty = renderToStaticMarkup(<CircularProgress value={0} aria-label="导入" />);
  expect(empty).toContain('visibility="hidden"');
  const unknown = renderToStaticMarkup(
    <CircularProgress value={null} showValue aria-label="导入" />,
  );
  expect(unknown).not.toContain("aria-valuenow");
  expect(unknown).toContain('stroke-dashoffset="75"');
});

test("圆形轨道独立染色，中心回调使用 Base UI 的格式化值和原始值", () => {
  const html = renderToStaticMarkup(
    <CircularProgress value={250} max={500} color="success" trackColor="primary">
      {(formattedValue, value) => `${value} 条（${formattedValue}）`}
    </CircularProgress>,
  );
  expect(html).toContain("250 条（50%）");
  expect(html).toContain("--lumen-tint:var(--primary)");
  expect(html).toContain("--lumen-tint:var(--success)");
});
