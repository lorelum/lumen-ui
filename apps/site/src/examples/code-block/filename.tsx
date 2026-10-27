import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

export default function CodeBlockFilename() {
  return (
    <div className="grid w-full gap-4">
      <CodeBlock
        filename="settings.json"
        language="json"
        code={'{\n  "theme": "linen",\n  "language": "zh-CN"\n}'}
      />
      <CodeBlock
        filename="notes.txt"
        language="text"
        copyable={false}
        code="保存配置后，重新打开应用即可生效。"
      />
    </div>
  );
}
