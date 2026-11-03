import type { ToolConfirmationStatus } from "@lorelum/lumen-ui/pro/tool-confirmation";
import type { StatusState } from "@lorelum/lumen-ui/components/status";
import type { MessageFrom } from "@lorelum/lumen-ui/pro/message";
import type { AttachmentData } from "@lorelum/lumen-ui/components/attachment";

const releaseSummary =
  "## 发布说明\n\n本次更新让任务导航与页面标题保持一致，窄窗口也能收起侧栏。\n\n- **导航**：按组查看任务，随时返回新会话。\n- **阅读**：标题跟随当前任务，正文保持清晰的行宽。\n- **验证**：先运行构建，再检查侧栏折叠与任务切换。\n\n```sh\nbun run build\n```\n\n这份内容来自演示资料，可继续调整语气或补充验收记录。";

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
export interface DemoTool {
  name: string;
  status: StatusState;
  input: string;
  output: string;
}
export interface DemoMessage {
  id: string;
  from: MessageFrom;
  content: string;
  attachments?: AttachmentData[];
  sources?: DemoSource[];
  question?: DemoQuestion;
  artifacts?: DemoArtifact[];
  confirmation?: {
    id: string;
    title: string;
    description: string;
    status: ToolConfirmationStatus;
    input: string;
  };
  tool?: DemoTool;
}
export const agentTasks = [
  { id: "release", title: "整理发布说明" },
  { id: "research", title: "核对设计资料" },
] as const;
export const taskMessages: Record<AgentTask, DemoMessage[]> = {
  new: [],
  release: [
    {
      id: "release-user",
      from: "user",
      content: "把这份示例发布记录整理成简短的发布说明，保留验证步骤。",
      attachments: [{ name: "release-notes.md", type: "text/markdown", size: 1840 }],
    },
    {
      id: "release-answer",
      confirmation: {
        id: "send-release",
        title: "发送发布摘要",
        description: "模拟发送到团队频道；确认后在本地显示结果。",
        status: "pending",
        input: JSON.stringify({ channel: "演示团队频道", artifact: "release-summary.md" }, null, 2),
      },
      tool: {
        name: "read_file",
        status: "completed",
        input: JSON.stringify({ path: "release-notes.md" }, null, 2),
        output: JSON.stringify(
          {
            title: "发布记录",
            changes: ["任务导航与页头保持一致", "窄窗口可收起侧栏"],
            verification: "bun run build",
          },
          null,
          2,
        ),
      },
      from: "assistant",
      content: releaseSummary,
      artifacts: [
        {
          id: "release-summary",
          filename: "release-summary.md",
          source: releaseSummary,
          language: "markdown",
          mimeType: "text/markdown;charset=utf-8",
        },
      ],
    },
  ],
  research: [
    {
      id: "research-user",
      from: "user",
      content: "核对资料中关于导航和对话布局的约定，列出需要保留的行为。",
    },
    {
      id: "research-answer",
      question: {
        title: "想继续核对哪一部分？",
        description: "选择重点后，我会补充对应的验收要点。",
        options: [
          {
            value: "reading",
            label: "导航与阅读",
            reply:
              "重点核对导航与阅读：任务切换后标题和当前项一致；向上阅读时追加内容不抢滚动，回底按钮可以恢复跟随。",
          },
          {
            value: "input",
            label: "输入与提交",
            reply:
              "重点核对输入与提交：Shift+Enter换行，输入法组合期间不发送，普通Enter提交；停止后保留已有内容，外观切换保留草稿。",
          },
        ],
      },
      tool: {
        name: "search_docs",
        status: "failed",
        input: JSON.stringify({ query: "Agent navigation and conversation layout" }, null, 2),
        output: "补充检索暂时失败，已核对的内容与来源仍保留。",
      },
      sources: [
        {
          id: "layout-notes",
          title: "Agent 布局约定",
          description: "导航、阅读与草稿的交互边界",
          content:
            "## Agent 布局约定\n\n侧栏与页头共享当前任务与折叠状态，切换任务后标题和当前项应保持一致。\n\n### 阅读消息\n\n消息列表只有一个滚动 viewport。用户向上阅读后，追加回复不应强制把读者拉回底部；通过回到底部按钮可以恢复跟随。\n\n### 输入草稿\n\n调整外观只改变样式，不重新挂载应用，因此输入草稿应保留。新会话会明确清空草稿和消息。",
        },
        {
          id: "delivery-notes",
          title: "交付核对记录",
          description: "真实输入、安装与截图验证",
          content:
            "## 交付核对记录\n\n公共组件需要同时提供可用的导出、安装闭包、真实示例与参数。\n\n运行构建后仍需检查实际交互：\n\n- 输入与发送可操作；\n- 工具输入输出可查看；\n- 来源按钮可以打开原文，关闭后仍在原对话。",
        },
      ],
      from: "assistant",
      content:
        "需要保留三点：\n\n1. 侧栏与页头共享当前任务和折叠状态。\n2. 阅读历史消息时不强制跳回底部。\n3. 输入草稿在调整外观时保留。\n\n资料核对结果可以继续补充来源和一份可下载的摘要。",
    },
  ],
};
