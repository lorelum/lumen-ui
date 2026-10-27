import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

export default function CodeBlockHeaderless() {
  return (
    <div className="grid w-full gap-4">
      <CodeBlock
        showHeader={false}
        language="typescript"
        code={"const ready = true;\nconsole.log(ready);"}
      />
      <CodeBlock showHeader={false} copyable={false} language="json" code={'{ "ready": true }'} />
    </div>
  );
}
