import type { ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";

export type DemoToolDetail =
  | { kind: "shell"; command: string; output: string }
  | { kind: "text"; text: string }
  | { kind: "files"; files: readonly string[] };
export type DemoTool = ToolCallData & { detail: DemoToolDetail };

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

// 三段共 80 条演示记录；用不同组件和工作内容展示规模，不生成运行请求。
export const inspectionCalls: DemoTool[] = components.flatMap((name) => [
  {
    id: `read-${name}`,
    title: `读取 ${name} 实现`,
    status: "completed" as const,
    summary: `核对公开属性与默认表面`,
    detail: { kind: "files" as const, files: [`packages/ui/src/components/${name}.tsx`] },
  },
  {
    id: `read-docs-${name}`,
    title: `核对 ${name} 文档`,
    status: "completed" as const,
    detail: {
      kind: "text" as const,
      text: `已对照 ${name} 的安装、用法、示例和参数；后续修改保留已有交互。`,
    },
  },
]);
export const implementationCalls: DemoTool[] = [
  ...components.flatMap((name) => [
    {
      id: `update-${name}`,
      title: `更新 ${name} 表面接线`,
      status: "completed" as const,
      summary: "复用公共材质与语义色",
      detail: {
        kind: "text" as const,
        text: `${name} 继续使用共享材质入口；未添加页面专属颜色覆盖。`,
      },
    },
    {
      id: `example-${name}`,
      title: `更新 ${name} 示例`,
      status: "completed" as const,
      detail: { kind: "files" as const, files: [`apps/site/src/examples/${name}/basic.tsx`] },
    },
  ]),
  ...[
    "主题变量",
    "安装闭包",
    "表单关联",
    "焦点状态",
    "文件导出",
    "默认文案",
    "错误提示",
    "动作光标",
  ].map((name, index) => ({
    id: `review-${index}`,
    title: `核对${name}`,
    status: "completed" as const,
    actor: index < 4 ? "组件检查" : "文档检查",
    detail: {
      kind: "text" as const,
      text: `${name}的检查结果已汇总到交付记录。此处展示子任务的公开结果，不执行后台任务。`,
    },
  })),
];
export const verificationCalls: DemoTool[] = components.flatMap((name) => [
  {
    id: `verify-${name}`,
    title: `检查 ${name} 类型`,
    status: "completed" as const,
    detail: {
      kind: "shell" as const,
      command: `bun run typecheck`,
      output: `${name}: 类型检查通过（演示记录）`,
    },
  },
  {
    id: `registry-${name}`,
    title: `检查 ${name} 安装文件`,
    status: "completed" as const,
    detail: { kind: "text" as const, text: `${name} 的源码与依赖文件已包含在安装清单中。` },
  },
]);
export const researchCalls: DemoTool[] = [
  {
    id: "read-layout",
    title: "读取布局约定",
    status: "completed",
    detail: { kind: "text", text: "侧栏、正文与阅读区分别承担导航、对话和文件检查。" },
  },
  {
    id: "read-delivery",
    title: "读取交付记录",
    status: "completed",
    detail: { kind: "files", files: ["layout-notes.md", "delivery-checklist.md"] },
  },
  {
    id: "search-more",
    title: "检索补充资料",
    status: "failed",
    summary: "补充索引暂不可用；已读取的资料保留",
    detail: {
      kind: "text",
      text: "本地失败场景：补充检索没有返回结果。可重试此项，已有资料不受影响。",
    },
  },
];
