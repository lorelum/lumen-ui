# @lorelum/lumen-ui-tool-presets

Optional presentation presets (`read`, `edit`, `command`, and `custom`) for LumenUI's `ToolCall` and `Conversation` components. Maps host tool snapshots into structured file views, unified diffs (via `@pierre/diffs`), and terminal output without executing tools.

Documentation: **[https://ui.lorelum.com/en/docs/tool-presets](https://ui.lorelum.com/en/docs/tool-presets)**

## Installation

```sh
npm install @lorelum/lumen-ui @lorelum/lumen-ui-tool-presets @pierre/diffs
```

Add the package output to your Tailwind CSS v4 `@source` directives alongside `@lorelum/lumen-ui`:

```css
@import "tailwindcss";
@import "@lorelum/lumen-ui/theme.css";
@source "../node_modules/@lorelum/lumen-ui/dist";
@source "../node_modules/@lorelum/lumen-ui-tool-presets/dist";
```

## Usage

```tsx
import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { useToolPresetProps } from "@lorelum/lumen-ui-tool-presets";

const calls = [
  {
    id: "read-1",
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

- **Read**: Shows the filename inline with full path tooltip; expands to display file content.
- **Edit**: Accepts unified patches or before/after file snapshots with line counts and `@pierre/diffs` rendering.
- **Command**: Renders the command string, terminal output, and exit status cleanly.
- **Custom**: Preserves host-defined types via `kind: "custom"` and `renderLabel` / `renderDetails`.

`react`, `@lorelum/lumen-ui`, and `@pierre/diffs` are declared as peer dependencies.

## License

MIT — see [LICENSE](https://github.com/lorelum/lumen-ui/blob/main/LICENSE) and [THIRD_PARTY_NOTICES.md](https://github.com/lorelum/lumen-ui/blob/main/packages/tool-presets/THIRD_PARTY_NOTICES.md).
