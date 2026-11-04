import { ToolCall, type ToolCallData } from "@lorelum/lumen-ui/pro/tool-call";

type Call = ToolCallData<{ path?: string; command?: string }, string>;
const calls: Call[] = [
  {
    id: "read-1",
    toolName: "Read",
    status: "completed",
    input: { path: "src/app.tsx" },
    output: "export function App() {}",
  },
  {
    id: "read-2",
    toolName: "Read",
    status: "completed",
    input: { path: "package.json" },
    output: "package metadata",
  },
  {
    id: "shell-1",
    toolName: "Bash",
    status: "completed",
    input: { command: "bun run typecheck" },
    output: "No type errors",
  },
];
export default function ToolCallBasic() {
  return (
    <ToolCall
      className="w-full min-w-0 max-w-xl"
      calls={calls}
      getMetadata={(call) => {
        // Explicit host mapping: the component never guesses categories from tool names.
        if (call.toolName === "Read")
          return {
            target: call.input?.path,
            activity: { kind: "read", resources: call.input?.path ? [call.input.path] : undefined },
          };
        if (call.toolName === "Bash")
          return { target: call.input?.command, activity: { kind: "command", count: 1 } };
        return undefined;
      }}
    />
  );
}
