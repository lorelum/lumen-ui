import { Shimmer } from "../../components/shimmer";
import { Collapsible } from "@base-ui/react/collapsible";
import { cn } from "cn";
import type { ReactNode } from "react";
import {
  Disclosure,
  DisclosureTrigger,
  disclosurePanelClassName,
  type DisclosureProps,
} from "../shared/disclosure";
import { isToolCallContentPresent } from "./presence";
import { ToolCallIndicator } from "./indicator";
import { ToolCallIcon } from "./icon";
import { resolveToolMetadata } from "./metadata";
import type { ToolCallData, ToolCallMetadata, ToolCallMetadataResolver } from "./types";

export type ToolCallItemProps<Call extends ToolCallData = ToolCallData> = DisclosureProps & {
  call: Call;
  getMetadata?: ToolCallMetadataResolver<Call>;
  renderDetails?: (call: Call) => ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
};
type InternalItemProps<Call extends ToolCallData> = ToolCallItemProps<Call> & {
  groupVisible?: boolean;
  resolvedMetadata?: ToolCallMetadata;
};
export function ToolCallItem<Call extends ToolCallData>(props: ToolCallItemProps<Call>) {
  return <ToolCallItemView {...props} />;
}
export function ToolCallItemView<Call extends ToolCallData>({
  call,
  getMetadata,
  resolvedMetadata,
  children,
  actions,
  groupVisible = true,
  renderDetails,
  className,
  ...props
}: InternalItemProps<Call>) {
  const metadata = resolvedMetadata ?? resolveToolMetadata(call, getMetadata);
  const hasDetails =
    metadata.hasDetails !== false && (renderDetails !== undefined || children != null);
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
            <span className="inline-flex shrink-0 items-center justify-center">
              <ToolCallIcon metadata={metadata} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex min-w-0 items-center gap-2">
                <Shimmer
                  active={call.status === "running"}
                  className="min-w-0 truncate"
                  style={{ color: "var(--foreground)" }}
                  title={call.toolName}
                >
                  {metadata.label ?? call.toolName}
                </Shimmer>
                {metadata.target && (
                  <Shimmer
                    active={call.status === "running"}
                    className="min-w-0 truncate font-mono text-xs"
                    title={metadata.target}
                  >
                    {metadata.target}
                  </Shimmer>
                )}
                {metadata.actor && <span className="shrink-0 text-xs">{metadata.actor}</span>}
              </span>
              {call.error && (
                <span className="mt-0.5 block truncate text-xs text-destructive" title={call.error}>
                  {call.error}
                </span>
              )}
            </span>
            <ToolCallIndicator status={call.status} />
          </span>
        );
        return (
          <>
            <div className="flex min-w-0 items-center gap-2">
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
