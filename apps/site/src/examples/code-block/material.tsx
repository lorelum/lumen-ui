import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

export default function CodeBlockMaterial() {
  return (
    <CodeBlock
      material="balanced"
      filename="welcome.py"
      language="python"
      code={'def greet(name: str):\n    return f"Hello, {name}!"\n\nprint(greet("LumenUI"))'}
    />
  );
}
