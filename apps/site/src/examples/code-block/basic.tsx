import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

export default function CodeBlockBasic() {
  return (
    <CodeBlock
      language="typescript"
      code={'const greeting = "Hello, LumenUI";\nconsole.log(greeting);'}
    />
  );
}
