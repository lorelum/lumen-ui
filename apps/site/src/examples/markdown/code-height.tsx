import { Markdown } from "@lorelum/lumen-ui/components/markdown";

const content = `配置可以直接复制到项目中：

\`\`\`json
{
  "name": "LumenUI",
  "theme": "linen",
  "components": [
    "CodeBlock",
    "Markdown"
  ]
}
\`\`\``;

export default function MarkdownCodeHeight() {
  return (
    <Markdown className="max-w-xl" codeBlockProps={{ maxLines: 4 }}>
      {content}
    </Markdown>
  );
}
