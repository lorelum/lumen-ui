import { Globe } from "lucide-react";
import { useToolPresetProps, type ToolPreset } from "@lorelum/lumen-ui-tool-presets";
import type { DemoTool } from "../model/tool-records";

function getPreset(call: DemoTool): ToolPreset | undefined {
  const detail = call.detail;
  if (detail?.kind === "code" && detail.language === "diff")
    return { kind: "edit", source: { kind: "patch", patch: detail.code } };
  if (call.metadata?.activity?.kind === "read" || call.toolName === "Read") {
    const path =
      call.metadata?.activity?.kind === "read" ? call.metadata.activity.resources?.[0] : undefined;
    return {
      kind: "read",
      path: path ?? call.metadata?.target ?? "",
      content:
        detail?.kind === "code"
          ? detail.code
          : typeof call.output === "string"
            ? call.output
            : call.output === undefined
              ? undefined
              : JSON.stringify(call.output, null, 2),
      language: detail?.kind === "code" ? detail.language : undefined,
    };
  }
  if (detail?.kind === "shell")
    return { kind: "command", command: detail.command, output: detail.output };
  if (detail?.kind === "links")
    return {
      kind: "custom",
      metadata: { icon: <Globe /> },
      details: (
        <ul className="m-0 list-none space-y-2 p-0">
          {detail.links.map((link) => (
            <li key={link.url}>
              <a
                className="underline-offset-4 hover:underline"
                href={link.url}
                target="_blank"
                rel="noreferrer"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      ),
    };
  return undefined;
}
export function useAgentToolProps(calls: readonly DemoTool[]) {
  return useToolPresetProps(calls, { getPreset });
}
