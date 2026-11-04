import { FileText, Globe, Pencil, Terminal, Wrench } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { CodeBlock } from "@lorelum/lumen-ui/components/code-block";
import type { ToolCallProps } from "@lorelum/lumen-ui/pro/tool-call";
import type { DemoTool } from "../model/tool-records";

export function agentToolProps(
  onRetry: (call: DemoTool) => void,
): Omit<ToolCallProps<DemoTool>, "calls"> {
  return {
    getMetadata: (call) => ({
      ...call.metadata,
      icon:
        call.toolName === "Shell" ? (
          <Terminal />
        ) : call.toolName === "Read" ? (
          <FileText />
        ) : call.toolName === "apply_patch" ? (
          <Pencil />
        ) : call.toolName === "web_search" ? (
          <Globe />
        ) : (
          <Wrench />
        ),
    }),
    renderDetails: (call) => (
      <div className="space-y-3">
        <CodeBlock
          language="json"
          code={call.inputText ?? JSON.stringify(call.input ?? {}, null, 2)}
          showHeader={false}
          maxLines={10}
        />
        {call.detail?.kind === "shell" ? (
          <CodeBlock
            language="sh"
            code={`$ ${call.detail.command}\n${call.detail.output}`}
            showHeader={false}
            maxLines={12}
          />
        ) : call.detail?.kind === "code" ? (
          <CodeBlock
            language={call.detail.language}
            code={call.detail.code}
            showHeader={false}
            maxLines={12}
          />
        ) : call.detail?.kind === "links" ? (
          <ul className="space-y-1 text-sm">
            {call.detail.links.map((link) => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noreferrer">
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        ) : call.output !== undefined ? (
          <CodeBlock
            language="json"
            code={JSON.stringify(call.output, null, 2)}
            showHeader={false}
            maxLines={12}
          />
        ) : null}
        {call.error && (
          <p className="text-sm">
            {typeof call.error === "string" ? call.error : JSON.stringify(call.error)}
          </p>
        )}
        {call.status === "failed" && (
          <Button variant="flat" color="default" size="sm" onClick={() => onRetry(call)}>
            重试此项
          </Button>
        )}
      </div>
    ),
  };
}
