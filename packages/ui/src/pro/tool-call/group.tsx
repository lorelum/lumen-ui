import { isToolCallContentPresent } from "./presence";
import { Collapsible } from "@base-ui/react/collapsible";
import { mergeProps } from "@base-ui/react/merge-props";
import { cn } from "cn";
import type { ReactNode } from "react";
import type { StatusState } from "../../components/status";
import { ToolCallIndicator } from "./indicator";
import { ToolCallIcon } from "./icon";
import { useSurfaceMaterial } from "../../components/shared/use-surface-material";
import type { MaterialInput } from "../../themes";
import {
  Disclosure,
  DisclosureTrigger,
  disclosurePanelClassName,
  type DisclosureProps,
} from "../shared/disclosure";
import { ToolCallItemView } from "./item";
import { summarizeToolCalls, toolCallStatusLabels, type ToolCallData } from "./summary";
export type ToolCallProps = DisclosureProps & {
  title: string;
  icon?: ReactNode;
  status: StatusState;
  calls: readonly ToolCallData[];
  activity?: string;
  actions?: ReactNode;
  renderDetails?: (call: ToolCallData) => ReactNode;
  material?: MaterialInput;
};
export function ToolCallGroup({
  title,
  icon,
  status,
  calls,
  activity,
  actions,
  renderDetails,
  material,
  className,
  style,
  ...props
}: ToolCallProps) {
  const summary = summarizeToolCalls(calls);
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surface
  } = useSurfaceMaterial(material, {
    interactive: false,
    shadow: material ? "sm" : "none",
  });
  const statusText = [
    toolCallStatusLabels[status],
    summary.total > 0 ? `${summary.total} 次调用` : undefined,
    summary.text || undefined,
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <Disclosure
      {...mergeProps<"div">(surface, props)}
      data-slot="tool-call"
      data-status={status}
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
          <span className="flex min-w-0 flex-1 items-start gap-2">
            <span className="mt-0.5">
              <ToolCallIcon>{icon}</ToolCallIcon>
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="min-w-0 break-words">{title}</span>
                <span className="text-xs">{statusText}</span>
              </span>
              {activity && <span className="mt-1 block text-xs leading-relaxed">{activity}</span>}
            </span>
            {status !== "completed" && <ToolCallIndicator status={status} />}
          </span>
        );
        return (
          <>
            <div className="flex min-w-0 items-start gap-2">
              {calls.length ? (
                <DisclosureTrigger open={state.open} disabled={state.disabled}>
                  {label}
                </DisclosureTrigger>
              ) : (
                <div className="flex min-w-0 flex-1 py-1.5 text-sm">{label}</div>
              )}
              {actions && <div className="flex shrink-0 items-center gap-1 py-1">{actions}</div>}
            </div>
            <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
              {title}，{statusText}
            </span>
            <Collapsible.Panel keepMounted className={disclosurePanelClassName}>
              <ol aria-label={`${title}的调用记录`} className="m-0 list-none space-y-0.5 py-1 pl-6">
                {calls.map((call) => (
                  <li key={call.id}>
                    <ToolCallItemView
                      call={call}
                      disabled={state.disabled}
                      groupVisible={isToolCallContentPresent(state)}
                      renderDetails={renderDetails}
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
