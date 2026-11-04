import type { ToolConfirmationStatus } from "@lorelum/lumen-ui/pro/tool-confirmation";
import type { StatusState } from "@lorelum/lumen-ui/components/status";
import type { MessageFrom } from "@lorelum/lumen-ui/pro/message";
import type { AttachmentData } from "@lorelum/lumen-ui/components/attachment";
import {
  inspectionCalls,
  implementationCalls,
  verificationCalls,
  researchCalls,
  type DemoTool,
} from "./tool-records";
export type { DemoTool } from "./tool-records";

export type AgentTask = "new" | "release" | "research";
export interface DemoSource {
  id: string;
  title: string;
  description: string;
  content: string;
}
export interface DemoArtifact {
  id: string;
  filename: string;
  source: string;
  language: string;
  mimeType: string;
}
export interface DemoQuestion {
  title: string;
  description: string;
  options: { value: string; label: string; reply: string }[];
  answer?: string;
}
export interface DemoPlanStep {
  id: string;
  title: string;
  status: StatusState;
}
export type DemoPart =
  | { id: string; type: "text"; text: string; streaming?: boolean }
  | { id: string; type: "reasoning"; title: string; summary: string; status: StatusState }
  | { id: string; type: "tools"; title: string; status: StatusState; calls: DemoTool[] }
  | { id: string; type: "attachments"; files: AttachmentData[] }
  | { id: string; type: "file"; file: DemoArtifact }
  | { id: string; type: "sources"; sources: DemoSource[] }
  | { id: string; type: "plan"; title: string; steps: DemoPlanStep[] }
  | { id: string; type: "question"; question: DemoQuestion }
  | {
      id: string;
      type: "confirmation";
      title: string;
      description: string;
      status: ToolConfirmationStatus;
      input: string;
    };
export interface DemoMessage {
  id: string;
  from: MessageFrom;
  parts: DemoPart[];
}

const releaseFile: DemoArtifact = {
  id: "release-summary",
  filename: "release-summary.md",
  language: "markdown",
  mimeType: "text/markdown",
  source:
    "# 组件表面更新\n\n统一了控件的默认表面与玻璃边缘。\n\n- 使用公共语义色，保留亮暗模式。\n- 收窄边缘反光，避免宽幅泛光。\n- 保留组件既有键盘与焦点行为。\n\n## 验证\n\n```sh\nbun run typecheck\nbun run build\n```\n\n这是一份供工作台展示使用的示例文件。",
};
export const agentTasks = [
  { id: "release", title: "统一组件表面与文档" },
  { id: "research", title: "核对布局资料" },
] as const;
export const taskMessages: Record<AgentTask, DemoMessage[]> = {
  new: [],
  release: [
    {
      id: "release-user",
      from: "user",
      parts: [
        {
          id: "request",
          type: "text",
          text: "检查这批组件的默认表面，统一材质接线和文档，最后给我一份简短的改动说明。",
        },
        {
          id: "files",
          type: "attachments",
          files: [{ name: "component-notes.md", type: "text/markdown", size: 1840 }],
        },
      ],
    },
    {
      id: "release-answer",
      from: "assistant",
      parts: [
        {
          id: "intro",
          type: "text",
          text: "我先核对实现和文档，再统一公共表面，最后检查类型与安装入口。",
        },
        {
          id: "plan",
          type: "plan",
          title: "组件表面整理",
          steps: [
            { id: "inspect", title: "检查实现与现有约定", status: "completed" },
            { id: "update", title: "调整公共配方并同步示例", status: "completed" },
            { id: "verify", title: "核对类型与安装文件", status: "completed" },
          ],
        },
        {
          id: "inspect",
          type: "tools",
          title: "检查实现与文档",
          status: "completed",
          calls: inspectionCalls,
        },
        {
          id: "reason",
          type: "reasoning",
          title: "确定表面调整范围",
          status: "completed",
          summary:
            "默认染色和材质参数分别管理。沿用公共配方，避免在每个组件中添加独立颜色；正文和布局容器不重复铺设表面。",
        },
        {
          id: "update-note",
          type: "text",
          text: "问题集中在公共表面的接线。按共享规则修改，组件自己的几何和交互保持原样。",
        },
        {
          id: "update",
          type: "tools",
          title: "调整组件并核对示例",
          status: "completed",
          calls: implementationCalls,
        },
        {
          id: "verify-note",
          type: "text",
          text: "实现与示例已整理，接下来核对类型和各组件的安装文件。",
        },
        {
          id: "verify",
          type: "tools",
          title: "核对类型与安装入口",
          status: "completed",
          calls: verificationCalls,
        },
        {
          id: "result",
          type: "text",
          text: "已整理这批组件的默认表面和文档。完整改动说明保存在下方文件中，可打开阅读或下载。\n\n这轮展示包含 **80 次调用、三个连续阶段**；展开阶段可逐项查看记录。所有内容都是本地演示数据。",
        },
        { id: "result-file", type: "file", file: releaseFile },
        {
          id: "send-release",
          type: "confirmation",
          title: "发送改动说明",
          description: "本地模拟：确认后将说明标记为已发送，不向外部服务发送内容。",
          status: "pending",
          input: "文件：release-summary.md\n目标：演示团队频道",
        },
      ],
    },
  ],
  research: [
    {
      id: "research-user",
      from: "user",
      parts: [
        { id: "request", type: "text", text: "对照布局资料，看看输入区和正文滚动的职责是否清楚。" },
      ],
    },
    {
      id: "research-answer",
      from: "assistant",
      parts: [
        { id: "intro", type: "text", text: "我会先读取现有约定，再核对正文与输入区的边界。" },
        {
          id: "research-tools",
          type: "tools",
          title: "读取资料并检索补充信息",
          status: "completed",
          calls: researchCalls,
        },
        {
          id: "result",
          type: "text",
          text: "已读取两份资料。正文负责消息阅读与跟随，输入区固定在底部；上翻阅读不应被新内容拉走。补充检索失败，已有资料保留，可展开记录重试。",
        },
        {
          id: "sources",
          type: "sources",
          sources: [
            {
              id: "layout",
              title: "布局约定",
              description: "正文与输入器的滚动边界",
              content:
                "# 布局约定\n\n输入器固定于正文滚动区域之外。用户上翻后停止自动跟随，显式回到最新位置后恢复。",
            },
            {
              id: "delivery",
              title: "交付核对",
              description: "组件组合与文档要求",
              content: "# 交付核对\n\n组件以真实数据组合，正文、工具组和公开过程摘要按顺序展示。",
            },
          ],
        },
        {
          id: "question",
          type: "question",
          question: {
            title: "接下来先核对哪部分？",
            description: "选择后在本地追加对应检查方向。",
            options: [
              {
                value: "input",
                label: "输入与提交",
                reply: "接下来核对 Enter、发送按钮、运行中排队与停止是否使用一致的状态。",
              },
              {
                value: "reading",
                label: "消息阅读",
                reply: "接下来核对展开历史工具记录时是否保留位置，以及新内容的提示和回到底部。",
              },
            ],
          },
        },
      ],
    },
  ],
};
