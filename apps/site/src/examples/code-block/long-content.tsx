import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

const code = JSON.stringify(
  {
    project: "lumen-ui",
    components: [
      "Button",
      "Card",
      "Dialog",
      "Dropdown",
      "Input",
      "Select",
      "Table",
      "Tabs",
      "Tooltip",
      "CodeBlock",
    ].map((name, index) => ({
      name,
      order: index + 1,
      import: `@lorelum/lumen-ui/components/${name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase()}`,
    })),
  },
  null,
  2,
);

export default function CodeBlockLongContent() {
  return <CodeBlock filename="components.json" language="json" maxHeight={240} code={code} />;
}
