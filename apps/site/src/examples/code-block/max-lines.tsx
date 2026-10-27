import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";

const log = Array.from({ length: 12 }, (_, index) =>
  JSON.stringify({
    step: index + 1,
    component: "CodeBlock",
    message:
      "Read the source, preserve indentation, and keep the original line intact when it exceeds the available width.",
  }),
).join("\n");

export default function CodeBlockMaxLines() {
  return (
    <div className="grid w-full gap-4">
      <CodeBlock filename="result.json" language="json" maxLines={4} code={'{ "ready": true }'} />
      <CodeBlock filename="events.jsonl" language="jsonl" maxLines={4} code={log} />
    </div>
  );
}
