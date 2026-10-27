import { Markdown } from "@lorelum/lumen-ui/components/markdown";

export default function MarkdownCodeHeader() {
  return (
    <Markdown className="max-w-xl" codeBlockProps={{ showHeader: true }}>
      {"```typescript\nconst ready = true;\nconsole.log(ready);\n```"}
    </Markdown>
  );
}
