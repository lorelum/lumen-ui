import { Markdown } from "@lorelum/lumen-ui/components/markdown";

const content = `### 支持的内容

| 能力 | 说明 |
| --- | --- |
| 表格 | 沿用 Table 的原生语义 |
| 代码 | 高亮、复制与长内容展开 |

\`\`\`typescript
const answer = { ready: true };
console.log(answer);
\`\`\`

- [x] 支持任务列表
- [ ] 等待下一步

~~旧内容~~ 可以保留为修改记录。`;

export default function MarkdownContent() {
  return <Markdown className="max-w-xl">{content}</Markdown>;
}
