import { Collapsible } from "@base-ui/react/collapsible";
import { mergeProps } from "@base-ui/react/merge-props";
import {
  CheckIcon,
  CircleIcon,
  CircleAlertIcon,
  CircleSlashIcon,
  ListTodoIcon,
} from "lucide-react";
import { cn } from "cn";
import type { ReactNode } from "react";
import type { StatusState } from "../../components/status";
import { Spinner } from "../../components/spinner";
import { useSurfaceMaterial } from "../../components/shared/use-surface-material";
import type { MaterialInput } from "../../themes";
import {
  Disclosure,
  DisclosureTrigger,
  disclosurePanelClassName,
  type DisclosureProps,
} from "../shared/disclosure";
import { summarizePlan, planStatusLabels, type PlanStepData } from "./summary";

export type PlanProps = DisclosureProps & {
  title: string;
  steps: readonly PlanStepData[];
  updateNote?: string;
  actions?: ReactNode;
  material?: MaterialInput;
};

function StepIndicator({ status }: { status?: StatusState }) {
  const Icon =
    status === "completed"
      ? CheckIcon
      : status === "failed"
        ? CircleAlertIcon
        : status === "cancelled"
          ? CircleSlashIcon
          : status === "waiting"
            ? CircleIcon
            : ListTodoIcon;
  return (
    <span
      role="img"
      aria-label={status ? planStatusLabels[status] : "计划"}
      className={cn(
        "inline-flex size-4 shrink-0 items-center justify-center",
        status === "running"
          ? "text-primary"
          : status === "failed"
            ? "text-destructive"
            : "text-muted-foreground",
      )}
    >
      {status === "running" ? (
        <Spinner label={null} className="size-3.5" />
      ) : (
        <Icon aria-hidden="true" className="size-3.5" />
      )}
    </span>
  );
}

export function PlanView({
  title,
  steps,
  updateNote,
  actions,
  material,
  className,
  style,
  ...props
}: PlanProps) {
  const summary = summarizePlan(steps);
  const {
    className: surfaceClassName,
    style: surfaceStyle,
    ...surface
  } = useSurfaceMaterial(material, {
    interactive: false,
    shadow: material ? "sm" : "none",
  });
  return (
    <Disclosure
      {...mergeProps<"div">(surface, props)}
      data-slot="plan"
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
          <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
            <StepIndicator status={summary.indicator} />
            <span className="min-w-0 break-words">{title}</span>
            <span className="text-xs">{summary.text}</span>
            {summary.current && (
              <span className="basis-full pl-6 text-xs leading-relaxed text-foreground">
                {summary.current}
              </span>
            )}
          </span>
        );
        return (
          <>
            <div className="flex min-w-0 items-start gap-2">
              {steps.length ? (
                <DisclosureTrigger open={state.open} disabled={state.disabled}>
                  {label}
                </DisclosureTrigger>
              ) : (
                <div className="flex min-w-0 flex-1 py-1.5 text-sm">{label}</div>
              )}
              {actions && <div className="flex shrink-0 items-center gap-1 py-1">{actions}</div>}
            </div>
            {updateNote && <p className="mt-1 mb-2 pl-5.5 text-xs leading-relaxed">{updateNote}</p>}
            <span role="status" aria-live="polite" aria-atomic="true" className="sr-only">
              {title}，{summary.text}
              {summary.current ? `，${summary.current}` : ""}
            </span>
            <Collapsible.Panel className={disclosurePanelClassName}>
              <ol
                aria-label={`${title}的步骤`}
                className="m-0 list-none space-y-2 pt-2 pb-3 pl-5.5"
              >
                {steps.map((step) => (
                  <li
                    key={step.id}
                    data-slot="plan-step"
                    data-status={step.status}
                    className="flex min-w-0 items-start gap-2"
                  >
                    <span className="pt-0.5">
                      <StepIndicator status={step.status} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div
                        className={cn(
                          "text-sm leading-relaxed break-words",
                          step.status === "running" ? "text-primary" : "text-foreground",
                        )}
                      >
                        {step.title}
                      </div>
                      {step.description && (
                        <p className="mt-0.5 text-xs leading-relaxed whitespace-pre-wrap break-words">
                          {step.description}
                        </p>
                      )}
                    </div>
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
