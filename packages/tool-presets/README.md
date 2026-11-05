# LumenUI Tool Presets

为 ToolCall 和 Conversation 提供 Read、Edit、Command 的展示预设。工具名与业务数据由调用方显式适配，扩展不执行工具。

## 安装

```sh
bun add @lorelum/lumen-ui @lorelum/lumen-ui-tool-presets @pierre/diffs
```

沿用 LumenUI 的主题配置，在全局 Tailwind CSS 中增加扫描路径（相对 CSS 文件调整）：

```css
@source "../node_modules/@lorelum/lumen-ui-tool-presets/dist";
```

## 使用

```tsx
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { useToolPresetProps } from "@lorelum/lumen-ui-tool-presets";
const calls = [
  {
    id: "read",
    toolName: "Read",
    status: "completed" as const,
    input: { path: "src/app.ts" },
    output: 'export const name = "Lumen";',
  },
];
export function Example() {
  const props = useToolPresetProps(calls, {
    getPreset: (call) => ({
      kind: "read",
      path: call.input.path,
      content: call.output,
      language: "typescript",
    }),
  });
  return <ToolCall calls={calls} {...props} />;
}
```

Read 的文件名显示在调用行，完整路径通过 Tooltip 查看；展开只显示内容。Edit 接受 unified patch 或 before/after 文件数组，显示真实增删统计和 Pierre diff。Command 展示命令与输出，不重复参数 JSON。custom、renderLabel、renderDetails 保留宿主自定义能力。

此扩展仅通过 npm 包消费，不包含在主包或 shadcn ToolCall 源码安装中。React、LumenUI 与 @pierre/diffs 为 peer dependencies。
