import type { ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";

export type DemoToolDetail =
  | { kind: "shell"; command: string; output: string }
  | { kind: "code"; language: string; code: string }
  | { kind: "links"; links: readonly { title: string; url: string }[] };
export type DemoTool = ToolCallData & {
  detail?: DemoToolDetail;
};
const components = [
  "button",
  "input",
  "select",
  "dropdown",
  "tabs",
  "card",
  "dialog",
  "drawer",
  "tooltip",
  "popup",
  "checkbox",
  "scroll-area",
];

// Fictional local fixtures: 80 individual calls, with host-supplied activities.
export const inspectionCalls: DemoTool[] = components.flatMap((name) => {
  const path = `packages/ui/src/components/${name}.tsx`;
  const docs = `apps/site/content/docs/components/${name}.mdx`;
  const code = `const surface = useSurfaceMaterial(material, { interactive: true });\nreturn <Primitive {...props} style={surface.style} />;`;
  return [
    {
      id: `read-${name}`,
      toolName: "Shell",
      status: "completed",
      input: { command: `sed -n '1,120p' ${path}` },
      output: code,
      metadata: { target: path, activity: { kind: "read", resources: [path] } },
      detail: { kind: "code", language: "tsx", code },
    },
    {
      id: `read-docs-${name}`,
      toolName: "Shell",
      status: "completed",
      input: { command: `rg -n 'material|color|variant' ${docs}` },
      output: "18: material — 表面材质\n19: color — 语义颜色",
      metadata: { target: docs, activity: { kind: "search", count: 1 } },
      detail: {
        kind: "shell",
        command: `rg -n 'material|color|variant' ${docs}`,
        output: "18: material — 表面材质\n19: color — 语义颜色",
      },
    },
  ];
});
export const implementationCalls: DemoTool[] = [
  ...components.flatMap((name): DemoTool[] => {
    const path = `packages/ui/src/components/${name}.tsx`;
    const example = `apps/site/src/examples/${name}/basic.tsx`;
    const diff = `--- a/${path}\n+++ b/${path}\n@@ -1,2 +1,2 @@\n-const surface = useMaterial(material);\n+const surface = useSurfaceMaterial(material, { interactive: true });`;
    return [
      {
        id: `update-${name}`,
        toolName: "apply_patch",
        status: "completed",
        input: { patch: diff },
        output: { updated: [path] },
        metadata: { target: path, activity: { kind: "edit", resources: [path] } },
        detail: { kind: "code", language: "diff", code: diff },
      },
      {
        id: `example-${name}`,
        toolName: "Read",
        status: "completed",
        input: { path: example },
        output: '<Example material="glass" color="default" />',
        metadata: { target: example, activity: { kind: "read", resources: [example] } },
        detail: {
          kind: "code",
          language: "tsx",
          code: '<Example material="glass" color="default" />',
        },
      },
    ];
  }),
  ...["theme", "registry", "form", "focus", "exports", "copy", "errors", "actions"].map(
    (scope): DemoTool => ({
      id: `review-${scope}`,
      toolName: "Shell",
      status: "completed",
      input: { command: `bun test ${scope}` },
      output: { exitCode: 0, passed: 4, failed: 0 },
      metadata: { activity: { kind: "command", count: 1 } },
      detail: {
        kind: "shell",
        command: `bun test ${scope}`,
        output: "4 pass\n0 fail\n[local demo fixture]",
      },
    }),
  ),
];
export const verificationCalls: DemoTool[] = components.flatMap((name): DemoTool[] => [
  {
    id: `verify-${name}`,
    toolName: "Shell",
    status: "completed",
    input: { command: `bun test ${name}` },
    output: { exitCode: 0, passed: 3 },
    metadata: { activity: { kind: "command", count: 1 } },
    detail: {
      kind: "shell",
      command: `bun test ${name}`,
      output: "3 pass\n0 fail\n[local demo fixture]",
    },
  },
  {
    id: `registry-${name}`,
    toolName: "Read",
    status: "completed",
    input: { path: `registry/${name}.json` },
    output: { name, files: [`components/${name}.tsx`] },
    metadata: {
      target: `registry/${name}.json`,
      activity: { kind: "read", resources: [`registry/${name}.json`] },
    },
  },
]);
export const researchCalls: DemoTool[] = [
  {
    id: "read-layout",
    toolName: "Read",
    status: "completed",
    input: { path: "layout-notes.md" },
    output: "# 布局约定\n输入器固定于正文滚动区域之外。",
    metadata: {
      target: "layout-notes.md",
      activity: { kind: "read", resources: ["layout-notes.md"] },
    },
    detail: {
      kind: "code",
      language: "markdown",
      code: "# 布局约定\n输入器固定于正文滚动区域之外。",
    },
  },
  {
    id: "read-delivery",
    toolName: "Read",
    status: "completed",
    input: { path: "delivery-checklist.md" },
    output: "# 交付核对\n- 保留用户阅读位置\n- 显式回到最新消息",
    metadata: {
      target: "delivery-checklist.md",
      activity: { kind: "read", resources: ["delivery-checklist.md"] },
    },
  },
  {
    id: "search-more",
    toolName: "web_search",
    status: "failed",
    input: { query: "CSS scroll anchoring overflow-anchor" },
    error: "Search service unavailable (demo)",
    metadata: { activity: { kind: "web-search", count: 1 } },
  },
  {
    id: "search-more-attempt-2",
    toolName: "web_search",
    status: "completed",
    input: { query: "CSS scroll anchoring overflow-anchor" },
    output: [
      {
        title: "CSS scroll anchoring",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_anchoring",
      },
    ],
    metadata: { activity: { kind: "web-search", count: 1 } },
    detail: {
      kind: "links",
      links: [
        {
          title: "CSS scroll anchoring",
          url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_anchoring",
        },
      ],
    },
  },
];
