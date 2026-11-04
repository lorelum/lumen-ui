import { CheckIcon, Clock3Icon, CircleAlertIcon, CircleSlashIcon } from "lucide-react";
import { cn } from "cn";
import { Spinner } from "../../components/spinner";
import type { StatusState } from "../../components/status";
import { toolCallStatusLabels } from "./summary";
export function ToolCallIndicator({ status }: { status: StatusState }) {
  const Icon = {
    waiting: Clock3Icon,
    completed: CheckIcon,
    failed: CircleAlertIcon,
    cancelled: CircleSlashIcon,
  }[status === "running" ? "waiting" : status];
  return (
    <span
      role="img"
      aria-label={toolCallStatusLabels[status]}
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
        <Icon aria-hidden="true" className="size-3.5" />
      )}
    </span>
  );
}
