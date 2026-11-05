import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
import { useToolPresetProps } from "./use-tool-preset-props";

test("callbacks share one derivation and keep typed custom content", () => {
  const call = { id: "read", toolName: "Read", status: "running" as const, path: "src/app.ts" };
  let adaptations = 0;
  function Example() {
    const props = useToolPresetProps([call], {
      getPreset: (value) => {
        adaptations++;
        return { kind: "read", path: value.path, content: "" };
      },
      renderDetails: (value, _preset, content) => (
        <section data-path={value.path}>{content}</section>
      ),
    });
    props.getMetadata?.(call);
    props.getMetadata?.(call);
    return <ToolCall.Item call={call} open {...props} />;
  }
  const html = renderToStaticMarkup(<Example />);
  expect(adaptations).toBe(1);
  expect(html).toContain("文件内容为空");
  expect(html).toContain('data-path="src/app.ts"');
  expect(html).toContain('<span class="sr-only">（src/app.ts）</span>');
  expect(html.match(/data-slot="shimmer"/g)).toHaveLength(1);
  const trigger = html.match(/<span[^>]*data-slot="tooltip-trigger"[^>]*>([\s\S]*?)<\/span>/)?.[1];
  expect(trigger).toContain("app.ts");
  expect(trigger).not.toContain("Read");
  expect(html).not.toMatch(/\stitle=/);

  expect(html).not.toMatch(/<button[^>]*>[\s\S]*<button/);
});

test("unknown presets and missing output have no empty disclosure", () => {
  const call: ToolCallData = { id: "unknown", toolName: "Unknown", status: "completed" };
  function Example() {
    const props = useToolPresetProps([call], { getPreset: () => undefined });
    return <ToolCall.Item call={call} {...props} />;
  }
  expect(renderToStaticMarkup(<Example />)).not.toContain("<button");
});

test("command details show output without repeating input", () => {
  const call: ToolCallData = {
    id: "cmd",
    toolName: "Bash",
    status: "completed",
    input: { secretMarker: "INPUT_ONLY" },
  };
  function Example() {
    const props = useToolPresetProps([call], {
      getPreset: () => ({ kind: "command", command: "bun run typecheck", output: "", exitCode: 0 }),
    });
    return <ToolCall.Item call={call} open {...props} />;
  }
  const html = renderToStaticMarkup(<Example />);
  expect(html).toContain("Bash");
  expect(html).toContain("bun run typecheck");
  expect(html).toContain("无输出");
  expect(html).toContain("退出码：0");
  expect(html).not.toContain("INPUT_ONLY");
});
