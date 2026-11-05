import { ToolCall } from "@lorelum/lumen-ui/pro/tool-call";
import { useToolPresetProps } from "@lorelum/lumen-ui-tool-presets";
const call = {
  id: "search",
  toolName: "WebSearch",
  status: "completed" as const,
  query: "TypeScript documentation",
  results: [
    {
      title: "TypeScript Handbook",
      url: "https://www.typescriptlang.org/docs/handbook/intro.html",
    },
    {
      title: "TypeScript Reference",
      url: "https://www.typescriptlang.org/docs/handbook/2/types-from-types.html",
    },
  ],
};
export default function CustomResult() {
  const props = useToolPresetProps([call], {
    getPreset: (item) => ({
      kind: "custom",
      metadata: { target: item.query, activity: { kind: "web-search", count: 1 } },
      details: (
        <ul className="m-0 list-none space-y-2 p-0">
          {item.results.map((result) => (
            <li key={result.url}>
              <a
                href={result.url}
                onClick={(event) => event.preventDefault()}
                className="block truncate underline underline-offset-4"
                title={result.url}
              >
                {result.title}
              </a>
            </li>
          ))}
        </ul>
      ),
    }),
  });
  return (
    <ToolCall.Item className="mx-auto w-full min-w-0 max-w-xl" call={call} defaultOpen {...props} />
  );
}
