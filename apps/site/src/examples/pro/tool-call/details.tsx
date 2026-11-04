import { Globe } from "lucide-react";
import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
import { Image } from "@lorelum/lumen-ui/components/image";

type SearchResult = { title: string; url: string; icon: string };
type Call =
  | (ToolCallData<{ path: string }, { content: string }> & { toolName: "Read" })
  | (ToolCallData<{ path: string }, { patch: string }> & { toolName: "Edit" })
  | (ToolCallData<{ query: string }, { results: SearchResult[] }> & { toolName: "WebSearch" });
const calls: Call[] = [
  {
    id: "read",
    toolName: "Read",
    status: "completed",
    input: { path: "src/greeting.ts" },
    output: { content: 'export const greeting = "Hello";' },
  },
  {
    id: "edit",
    toolName: "Edit",
    status: "completed",
    input: { path: "src/greeting.ts" },
    output: {
      patch:
        '--- a/src/greeting.ts\n+++ b/src/greeting.ts\n@@ -1 +1 @@\n-export const greeting = "Hello";\n+export const greeting = "你好";',
    },
  },
  {
    id: "search",
    toolName: "WebSearch",
    status: "completed",
    input: { query: "TypeScript Bun documentation" },
    output: {
      results: [
        {
          title: "TypeScript",
          url: "https://www.typescriptlang.org/",
          icon: "https://www.typescriptlang.org/favicon-32x32.png",
        },
        { title: "Bun", url: "https://bun.sh/", icon: "https://bun.sh/favicon.ico" },
      ],
    },
  },
];
export default function ToolCallDetails() {
  return (
    <ToolCall
      className="w-full min-w-0 max-w-xl"
      calls={calls}
      getMetadata={(call) => {
        if (call.toolName === "Read" || call.toolName === "Edit")
          return {
            target: call.input?.path,
            activity: {
              kind: call.toolName === "Read" ? "read" : "edit",
              resources: call.input?.path ? [call.input.path] : undefined,
            },
          };
        return { target: call.input?.query, activity: { kind: "web-search", count: 1 } };
      }}
      renderDetails={(call) => {
        // The discriminated tool name keeps each original output type intact.
        if (call.toolName === "Read")
          return (
            <CodeBlock
              filename={call.input?.path}
              language="typescript"
              code={call.output?.content ?? ""}
            />
          );
        if (call.toolName === "Edit")
          return (
            <CodeBlock
              filename={call.input?.path}
              language="diff"
              code={call.output?.patch ?? ""}
            />
          );
        return (
          <ul className="m-0 list-none space-y-2 p-0">
            {call.output?.results.map((result) => (
              <li key={result.url}>
                <a
                  href={result.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2 rounded-sm underline-offset-4 hover:underline"
                >
                  <Image
                    src={result.icon}
                    alt=""
                    width={16}
                    height={16}
                    fit="contain"
                    fallback={<Globe className="size-4" />}
                    loadingFallback={<Globe className="size-4" />}
                  />
                  <span className="min-w-0">
                    <span className="block">{result.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {result.url}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        );
      }}
    />
  );
}
