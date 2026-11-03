import type { StatusState } from "@lorelum/lumen-ui/components/status";
import type { MessageFrom } from "@lorelum/lumen-ui/pro/message";
import type { AttachmentData } from "@lorelum/lumen-ui/components/attachment";

export type AgentTask = "new" | "release" | "research";
export interface DemoMessage {
  id: string;
  from: MessageFrom;
  content: string;
  attachments?: AttachmentData[];
  tool?: { name: string; status: StatusState; input: string; output: string };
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
      content:
        "## 发布说明\n\n本次更新让任务导航与页面标题保持一致，窄窗口也能收起侧栏。\n\n- **导航**：按组查看任务，随时返回新会话。\n- **阅读**：标题跟随当前任务，正文保持清晰的行宽。\n- **验证**：先运行构建，再检查侧栏折叠与任务切换。\n\n```sh\nbun run build\n```\n\n这份内容来自演示资料，可继续调整语气或补充验收记录。",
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
      from: "assistant",
      content:
        "需要保留三点：\n\n1. 侧栏与页头共享当前任务和折叠状态。\n2. 阅读历史消息时不强制跳回底部。\n3. 输入草稿在调整外观时保留。\n\n资料核对结果可以继续补充来源和一份可下载的摘要。",
    },
  ],
};
