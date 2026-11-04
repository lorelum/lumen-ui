import type { ReactNode } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { CheckIcon, Clock3Icon, CircleAlertIcon, CircleSlashIcon } from "lucide-react";
import { cn } from "cn";
import { Spinner } from "../components/spinner";
import type { StatusState } from "../components/status";
import {
  Disclosure,
  DisclosureTrigger,
  disclosurePanelClassName,
  type DisclosureProps,
} from "./shared/disclosure";

export type ReasoningChangeDetails = Parameters<NonNullable<DisclosureProps["onOpenChange"]>>[1];
export type ReasoningProps = Omit<DisclosureProps, "title"> & {
  title: string;
  status: StatusState;
  durationMs?: number;
  children?: ReactNode;
};
const statusLabels: Record<StatusState, string> = {
  waiting: "等待中",
  running: "运行中",
  completed: "已完成",
  failed: "失败",
  cancelled: "已取消",
};
const statusIcons = {
  waiting: Clock3Icon,
  completed: CheckIcon,
  failed: CircleAlertIcon,
  cancelled: CircleSlashIcon,
};

export function Reasoning({
  title,
  status,
  durationMs,
  className,
  children,
  ...props
}: ReasoningProps) {
  const duration =
    durationMs !== undefined && Number.isFinite(durationMs) && durationMs >= 0
      ? durationMs < 1000
        ? `${Math.round(durationMs)} 毫秒`
        : `${(durationMs / 1000).toFixed(1)} 秒`
      : undefined;
  const Icon = statusIcons[status === "running" ? "waiting" : status];
  return (
    <Disclosure
      {...props}
      data-slot="reasoning"
      className={(state) =>
        cn(
          "min-w-0 text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      {(state) => (
        <>
          <DisclosureTrigger open={state.open} disabled={state.disabled}>
            <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex size-4 shrink-0 items-center justify-center",
                  status === "failed"
                    ? "text-destructive"
                    : status === "running"
                      ? "text-primary"
                      : "text-muted-foreground",
                )}
              >
                {status === "running" ? (
                  <Spinner label={null} className="size-3.5" />
                ) : (
                  <Icon className="size-3.5" />
                )}
              </span>
              <span>{title}</span>
              <span className="text-xs">{statusLabels[status]}</span>
              {duration !== undefined && <span className="text-xs">{duration}</span>}
            </span>
          </DisclosureTrigger>
          <Collapsible.Panel className={disclosurePanelClassName}>
            <div className="py-2 pl-6 text-sm leading-relaxed">{children}</div>
          </Collapsible.Panel>
        </>
      )}
    </Disclosure>
  );
}
