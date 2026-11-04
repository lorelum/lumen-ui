import {
  CheckIcon,
  Clock3Icon,
  CircleAlertIcon,
  CircleSlashIcon,
  TextCursorInputIcon,
} from "lucide-react";
import { cn } from "cn";
import { Spinner } from "../../components/spinner";
import type { ToolCallStatus } from "./types";
import { toolCallStatusLabels } from "./summary";
export function ToolCallIndicator({ status }: { status: ToolCallStatus }) {
  const Icon =
    status === "input-streaming"
      ? TextCursorInputIcon
      : status === "waiting"
        ? Clock3Icon
        : status === "completed"
          ? CheckIcon
          : status === "failed"
            ? CircleAlertIcon
            : CircleSlashIcon;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 text-xs",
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
      <span className={status === "completed" ? "sr-only" : undefined}>
        {toolCallStatusLabels[status]}
      </span>
    </span>
  );
}
