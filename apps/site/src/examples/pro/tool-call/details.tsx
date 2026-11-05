import { Globe } from "lucide-react";
import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";
import { Image } from "@lorelum/lumen-ui/components/image";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";
import { useToolPresetProps } from "@lorelum/lumen-ui-tool-presets";

type SearchResult = { title: string; url: string; icon: string };
type FileSnapshot = { path: string; before: string; after: string };
type Call =
  | (ToolCallData<{ path: string }, { content: string }> & { toolName: "Read" })
  | (ToolCallData<{ patch: string }, { applied: boolean }> & { toolName: "Edit" })
  | (ToolCallData<{ files: readonly FileSnapshot[] }, { applied: boolean }> & {
      toolName: "MultiEdit";
    })
  | (ToolCallData<{ command: string }, { stdout: string; exitCode: number }> & {
      toolName: "Shell";
    })
  | (ToolCallData<{ query: string }, { results: SearchResult[] }> & {
      toolName: "WebSearch";
    });

const calls: Call[] = [
  {
    id: "read",
    toolName: "Read",
    status: "completed",
    input: { path: "src/greeting.ts" },
    output: { content: 'export const greeting = "Hello";' },
  },
  {
    id: "edit-patch",
    toolName: "Edit",
    status: "completed",
    input: {
      patch:
        '--- a/src/greeting.ts\n+++ b/src/greeting.ts\n@@ -1 +1 @@\n-export const greeting = "Hello";\n+export const greeting = "你好";',
    },
    output: { applied: true },
  },
  {
    id: "edit-files",
    toolName: "MultiEdit",
    status: "completed",
    input: {
      files: [
        {
          path: "src/greeting.ts",
          before: 'export const greeting = "Hello";',
          after: 'export const greeting = "你好";',
        },
        {
          path: "src/welcome.ts",
          before: 'export const welcome = "Welcome";',
          after: 'export const welcome = "欢迎";',
        },
      ],
    },
    output: { applied: true },
  },
  {
    id: "command",
    toolName: "Shell",
    status: "completed",
    input: { command: "bun test" },
    output: { stdout: "52 tests passed", exitCode: 0 },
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
  const presetProps = useToolPresetProps(calls, {
    getPreset(call) {
      switch (call.toolName) {
        case "Read":
          return call.input
            ? { kind: "read", path: call.input.path, content: call.output?.content }
            : undefined;
        case "Edit":
          return call.input
            ? { kind: "edit", source: { kind: "patch", patch: call.input.patch } }
            : undefined;
        case "MultiEdit":
          return call.input
            ? { kind: "edit", source: { kind: "files", files: call.input.files } }
            : undefined;
        case "Shell":
          return call.input
            ? {
                kind: "command",
                command: call.input.command,
                output: call.output?.stdout,
                exitCode: call.output?.exitCode,
              }
            : undefined;
        case "WebSearch": {
          if (!call.input || !call.output) return undefined;
          return {
            kind: "custom",
            metadata: {
              target: call.input.query,
              activity: { kind: "web-search", count: 1 },
            },
            details: (
              <ul className="m-0 list-none space-y-2 p-0">
                {call.output.results.map((result) => (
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
            ),
          };
        }
      }
    },
    renderLabel(call, preset, defaultLabel) {
      if (call.toolName !== "WebSearch" || preset.kind !== "custom" || !call.input)
        return defaultLabel;
      return (
        <Tooltip>
          <Tooltip.Trigger render={<span className="min-w-0" />} tabIndex={-1}>
            {defaultLabel}
            <span className="sr-only">（{call.input.query}）</span>
          </Tooltip.Trigger>
          <Tooltip.Content>
            <span className="whitespace-pre-wrap break-all">{call.input.query}</span>
          </Tooltip.Content>
        </Tooltip>
      );
    },
  });

  return <ToolCall className="w-full min-w-0 max-w-xl" calls={calls} {...presetProps} />;
}
