import { isToolCallContentPresent } from "./presence";
import { Collapsible } from "@base-ui/react/collapsible";
import { cn } from "cn";
import type { ReactNode } from "react";
import { ToolCallIndicator } from "./indicator";
import { ToolCallIcon } from "./icon";
import {
  Disclosure,
  DisclosureTrigger,
  disclosurePanelClassName,
  type DisclosureProps,
} from "../shared/disclosure";
import { toolCallStatusLabels, type ToolCallData } from "./summary";
export type ToolCallItemProps = DisclosureProps & {
  call: ToolCallData;
  children?: ReactNode;
  actions?: ReactNode;
};
type InternalItemProps = ToolCallItemProps & {
  groupVisible?: boolean;
  renderDetails?: (call: ToolCallData) => ReactNode;
};
export function ToolCallItem({ children, ...props }: ToolCallItemProps) {
  return <ToolCallItemView {...props}>{children}</ToolCallItemView>;
}
export function ToolCallItemView({
  call,
  children,
  actions,
  groupVisible = true,
  renderDetails,
  className,
  ...props
}: InternalItemProps) {
  const hasDetails = call.hasDetails !== false && (renderDetails !== undefined || children != null);
  return (
    <Disclosure
      {...props}
      data-slot="tool-call-item"
      data-status={call.status}
      className={(state) =>
        cn(
          "min-w-0 text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      {(state) => {
        const label = (
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <ToolCallIcon>{call.icon}</ToolCallIcon>
            <span className="min-w-0 truncate text-foreground" title={call.title}>
              {call.title}
            </span>
            {call.actor && <span className="shrink-0 text-xs">{call.actor}</span>}
            {call.summary && (
              <span className="min-w-0 flex-1 truncate text-xs" title={call.summary}>
                {call.summary}
              </span>
            )}
            {call.status === "completed" ? (
              <span className="sr-only">{toolCallStatusLabels[call.status]}</span>
            ) : (
              <ToolCallIndicator status={call.status} />
            )}
          </span>
        );
        return (
          <>
            <div className="flex min-w-0 items-start gap-2">
              {hasDetails ? (
                <DisclosureTrigger open={state.open} disabled={state.disabled}>
                  {label}
                </DisclosureTrigger>
              ) : (
                <div className="flex min-w-0 flex-1 py-1.5 pr-5.5 text-sm">{label}</div>
              )}
              {actions && <div className="flex shrink-0 items-center gap-1 py-1">{actions}</div>}
            </div>
            {hasDetails && (
              <Collapsible.Panel className={disclosurePanelClassName}>
                {groupVisible && isToolCallContentPresent(state) && (
                  <div className="space-y-3 pt-1 pb-3 pl-6 text-sm text-foreground">
                    {renderDetails ? renderDetails(call) : children}
                  </div>
                )}
              </Collapsible.Panel>
            )}
          </>
        );
      }}
    </Disclosure>
  );
}
