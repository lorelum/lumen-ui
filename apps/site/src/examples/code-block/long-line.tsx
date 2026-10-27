import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

const event = {
  type: "component.updated",
  project: "lumen-ui",
  component: "CodeBlock",
  changes: ["syntax highlighting", "copy source", "expand long content", "preserve indentation"],
};

export default function CodeBlockLongLine() {
  return <CodeBlock filename="event.json" language="json" code={JSON.stringify(event)} />;
}
