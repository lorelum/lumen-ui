import { Clock3Icon, CircleAlertIcon, CircleSlashIcon, TextCursorInputIcon } from "lucide-react";
import { cn } from "cn";
import type { ToolCallStatus } from "./types";
import { toolCallStatusLabels } from "./summary";
export function ToolCallIndicator({ status }: { status: ToolCallStatus }) {
  if (status === "completed" || status === "running")
    return <span className="sr-only">{toolCallStatusLabels[status]}</span>;
  const Icon =
    status === "input-streaming"
      ? TextCursorInputIcon
      : status === "waiting"
        ? Clock3Icon
        : status === "failed"
          ? CircleAlertIcon
          : CircleSlashIcon;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 text-xs",
        status === "failed" ? "text-destructive" : "text-muted-foreground",
      )}
    >
      <Icon aria-hidden="true" className="size-3.5" />
      <span>{toolCallStatusLabels[status]}</span>
    </span>
  );
}
