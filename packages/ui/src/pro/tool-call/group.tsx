import { Shimmer } from "../../components/shimmer";
import { Collapsible } from "@base-ui/react/collapsible";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import type { ReactNode } from "react";
import { useSurfaceMaterial } from "../../components/shared/use-surface-material";
import type { MaterialInput } from "../../themes";
import {
  Disclosure,
  DisclosureTrigger,
  disclosurePanelClassName,
  type DisclosureProps,
} from "../shared/disclosure";
import { ToolCallIcon } from "./icon";
import { ToolCallItemView } from "./item";
import { isToolCallContentPresent } from "./presence";
import { resolveToolCalls } from "./metadata";
import { summarizeToolCalls } from "./summary";
import type { ToolCallData, ToolCallMetadataResolver } from "./types";

export type ToolCallProps<Call extends ToolCallData = ToolCallData> = Omit<
  DisclosureProps,
  "title"
> & {
  calls: readonly Call[];
  getMetadata?: ToolCallMetadataResolver<Call>;
  summary?: string;
  icon?: ReactNode;
  actions?: ReactNode;
  renderDetails?: (call: Call) => ReactNode;
  renderLabel?: (call: Call, defaultLabel: ReactNode) => ReactNode;
  renderTarget?: (call: Call, target: string) => ReactNode;
  material?: MaterialInput;
};
export function ToolCallGroup<Call extends ToolCallData>({
  calls,
  getMetadata,
  summary: summaryOverride,
  icon,
  actions,
  renderDetails,
  renderLabel,
  renderTarget,
  material,
  className,
  style,
  ...props
}: ToolCallProps<Call>) {
  const resolved = resolveToolCalls(calls, getMetadata);
  const summary = summarizeToolCalls(resolved);
  const labelText = summaryOverride ?? summary.text;
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surface
  } = useSurfaceMaterial(material, { interactive: false, shadow: material ? "sm" : "none" });
  return (
    <Disclosure
      {...mergeProps<"div">(surface, props)}
      data-slot="tool-call"
      className={(state) =>
        cn(
          "min-w-0 text-muted-foreground",
          material && "rounded-xl p-3",
          surfaceClassName,
          typeof className === "function" ? className(state) : className,
        )
      }
      style={(state) => ({
        ...surfaceStyle,
        ...(typeof style === "function" ? style(state) : style),
      })}
    >
      {(state) => {
        const label = (
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <span className="inline-flex shrink-0 items-center justify-center">
              <ToolCallIcon>{icon}</ToolCallIcon>
            </span>
            <span className="flex min-w-0 flex-1 items-center gap-2">
              <Shimmer
                active={summary.counts.running > 0}
                className="min-w-0 truncate"
                title={labelText}
              >
                {labelText}
              </Shimmer>
              {summary.statusText && (
                <span className="max-w-1/2 shrink-0 truncate" title={summary.statusText}>
                  {summary.statusText}
                </span>
              )}
            </span>
          </span>
        );
        return (
          <>
            <div className="flex min-w-0 items-center gap-2">
              {resolved.length ? (
                <DisclosureTrigger open={state.open} disabled={state.disabled}>
                  {label}
                </DisclosureTrigger>
              ) : (
                <div className="flex min-w-0 flex-1 py-1.5 text-sm">{label}</div>
              )}
              {actions && <div className="flex shrink-0 items-center gap-1 py-1">{actions}</div>}
            </div>
            <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
              {labelText}
              {summary.statusText ? `，${summary.statusText}` : ""}
            </span>
            <Collapsible.Panel keepMounted className={disclosurePanelClassName}>
              <ol aria-label="工具调用记录" className="m-0 list-none space-y-0.5 py-1 pl-6">
                {resolved.map(({ call, metadata }) => (
                  <li key={call.id}>
                    <ToolCallItemView
                      call={call}
                      resolvedMetadata={metadata}
                      disabled={state.disabled}
                      groupVisible={isToolCallContentPresent(state)}
                      renderDetails={renderDetails}
                      renderLabel={renderLabel}
                      renderTarget={renderTarget}
                    />
                  </li>
                ))}
              </ol>
            </Collapsible.Panel>
          </>
        );
      }}
    </Disclosure>
  );
}
