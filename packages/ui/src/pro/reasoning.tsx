import { Collapsible } from "@base-ui/react/collapsible";
import { CheckIcon, Clock3Icon, CircleAlertIcon, CircleSlashIcon } from "lucide-react";
import { cn } from "cn";
import { Spinner } from "../components/spinner";
import { Shimmer } from "../components/shimmer";
import { Markdown } from "../components/markdown";
import {
  Disclosure,
  DisclosureTrigger,
  disclosurePanelClassName,
  type DisclosureProps,
} from "./shared/disclosure";
import {
  getReasoningPresentation,
  type ReasoningInput,
  type ReasoningStatus,
} from "./reasoning/presentation";

export type { ReasoningInput, ReasoningStatus } from "./reasoning/presentation";
export type ReasoningChangeDetails = Parameters<NonNullable<DisclosureProps["onOpenChange"]>>[1];
export type ReasoningProps = Omit<DisclosureProps, "title"> &
  ReasoningInput & {
    status: ReasoningStatus;
    durationMs?: number;
  };
const statusIcons = {
  waiting: Clock3Icon,
  running: Clock3Icon,
  streaming: Clock3Icon,
  completed: CheckIcon,
  failed: CircleAlertIcon,
  cancelled: CircleSlashIcon,
};

export function Reasoning({
  type,
  text,
  title,
  preview,
  status,
  durationMs,
  className,
  ...props
}: ReasoningProps) {
  const content = type === "raw" ? { type, text, preview } : { type, title, text };
  const presentation = getReasoningPresentation({ ...content, status, durationMs });
  const Icon = statusIcons[status];
  const label = (
    <span className="flex min-w-0 flex-1 items-center gap-2">
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-4 shrink-0 items-center justify-center",
          status === "failed"
            ? "text-destructive"
            : presentation.working
              ? "text-primary"
              : "text-muted-foreground",
        )}
      >
        {presentation.working ? (
          <Spinner label={null} className="size-3.5" />
        ) : (
          <Icon className="size-3.5" />
        )}
      </span>
      <span className="flex min-w-0 flex-1 items-baseline gap-2">
        {presentation.working ? (
          <Shimmer className="min-w-0 truncate" title={presentation.label}>
            {presentation.label}
          </Shimmer>
        ) : (
          <span
            className={status === "completed" ? "shrink-0" : "min-w-0 truncate"}
            title={presentation.label}
          >
            {presentation.label}
          </span>
        )}
        {presentation.secondary && (
          <span className="min-w-0 truncate text-xs" title={presentation.secondary}>
            {presentation.secondary}
          </span>
        )}
      </span>
    </span>
  );
  return (
    <Disclosure
      {...props}
      data-slot="reasoning"
      data-status={status}
      data-type={type}
      className={(state) =>
        cn(
          "min-w-0 text-muted-foreground",
          typeof className === "function" ? className(state) : className,
        )
      }
    >
      {(state) => (
        <>
          {presentation.hasBody ? (
            <DisclosureTrigger open={state.open} disabled={state.disabled}>
              {label}
            </DisclosureTrigger>
          ) : (
            <div data-slot="reasoning-label" className="flex min-w-0 items-start py-1.5 text-sm">
              {label}
            </div>
          )}
          {presentation.hasBody && (
            <Collapsible.Panel className={disclosurePanelClassName}>
              <div className="py-2 pl-6 text-sm leading-relaxed">
                <Markdown streaming={presentation.streaming}>{presentation.text}</Markdown>
              </div>
            </Collapsible.Panel>
          )}
        </>
      )}
    </Disclosure>
  );
}
