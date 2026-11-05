"use client";

import { useMemo, type ReactNode } from "react";
import { Tooltip } from "@lorelum/lumen-ui/components/tooltip";
import type { ToolCallData, ToolCallProps } from "@lorelum/lumen-ui/pro/tool-call";
import { derivePresentations, type PresetPresentation } from "./presentation";
import { ReadDetails } from "./read";
import { CommandDetails } from "./command";
import { EditDetails } from "./edit";
import type { ToolPresetOptions } from "./types";

function presetLabel(presentation: PresetPresentation, defaultLabel: ReactNode) {
  const { preset, edit } = presentation;
  if (preset?.kind === "custom") return preset.header ?? defaultLabel;
  return (
    <>
      {defaultLabel}
      {edit?.valid && (
        <span
          className="ml-auto inline-flex shrink-0 gap-1.5 tabular-nums"
          aria-label={`新增 ${edit.additions} 行，删除 ${edit.deletions} 行`}
        >
          <span className="text-success">+{edit.additions}</span>
          <span className="text-destructive">−{edit.deletions}</span>
        </span>
      )}
    </>
  );
}

export function useToolPresetProps<Call extends ToolCallData>(
  calls: readonly Call[],
  options: ToolPresetOptions<Call>,
): Pick<ToolCallProps<Call>, "getMetadata" | "renderLabel" | "renderTarget" | "renderDetails"> {
  const { getPreset, renderLabel, renderDetails, diffOptions } = options;
  const presentations = useMemo(() => derivePresentations(calls, getPreset), [calls, getPreset]);
  return useMemo(
    () => ({
      getMetadata(call: Call) {
        return presentations.get(call.id)?.metadata ?? { hasDetails: false, ...call.metadata };
      },
      renderTarget(call: Call, target: string) {
        const paths = presentations.get(call.id)?.paths;
        if (!paths?.length) return target;
        return (
          <Tooltip>
            <Tooltip.Trigger
              render={<span />}
              className="underline decoration-dotted decoration-muted-foreground/40 underline-offset-4"
              tabIndex={-1}
            >
              {target}
              <span className="sr-only">（{paths.join("，")}）</span>
            </Tooltip.Trigger>
            <Tooltip.Content>
              <span className="whitespace-pre-wrap break-all">{paths.join("\n")}</span>
            </Tooltip.Content>
          </Tooltip>
        );
      },
      renderLabel(call: Call, defaultLabel: ReactNode) {
        const presentation = presentations.get(call.id);
        if (!presentation?.preset) return defaultLabel;
        const label = presetLabel(presentation, defaultLabel);
        return renderLabel ? renderLabel(call, presentation.preset, label) : label;
      },
      renderDetails(call: Call) {
        const presentation = presentations.get(call.id);
        const preset = presentation?.preset;
        if (!preset) return null;
        let details: ReactNode = null;
        if (preset.kind === "read") details = <ReadDetails preset={preset} />;
        else if (preset.kind === "command") details = <CommandDetails preset={preset} />;
        else if (preset.kind === "edit" && presentation.edit)
          details = <EditDetails edit={presentation.edit} options={diffOptions} />;
        else if (preset.kind === "custom") details = preset.details;
        return renderDetails ? renderDetails(call, preset, details) : details;
      },
    }),
    [presentations, renderLabel, renderDetails, diffOptions],
  );
}
