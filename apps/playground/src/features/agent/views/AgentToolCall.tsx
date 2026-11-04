import { Bot, FileText, Files, Layers, Terminal } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
import type { ToolCallProps } from "@lorelum/lumen-ui/pro/tool-call";
import type { DemoPart } from "../model/scenarios";

type ToolPart = Extract<DemoPart, { type: "tools" }>;
export function agentToolProps(part: ToolPart, onRetry: (callId: string) => void): ToolCallProps {
  return {
    title: part.title,
    icon: <Layers />,
    status: part.status,
    calls: part.calls.map((call) => ({
      ...call,
      icon: call.actor ? (
        <Bot />
      ) : call.detail.kind === "shell" ? (
        <Terminal />
      ) : call.detail.kind === "files" ? (
        <Files />
      ) : (
        <FileText />
      ),
    })),
    renderDetails: (call) => {
      const detail = part.calls.find((item) => item.id === call.id)?.detail;
      if (!detail) return null;
      return (
        <>
          {detail.kind === "shell" ? (
            <CodeBlock
              language="sh"
              code={`$ ${detail.command}\n${detail.output}`}
              showHeader={false}
              maxLines={10}
            />
          ) : detail.kind === "files" ? (
            <ul className="space-y-1 text-xs">
              {detail.files.map((file) => (
                <li key={file} className="break-all font-mono">
                  {file}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm leading-relaxed">{detail.text}</p>
          )}
          {call.status === "failed" && (
            <Button variant="flat" color="default" size="sm" onClick={() => onRetry(call.id)}>
              重试此项
            </Button>
          )}
        </>
      );
    },
  };
}
