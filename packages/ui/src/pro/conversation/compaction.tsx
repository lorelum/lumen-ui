import type { ComponentPropsWithRef } from "react";
import { Scissors, CircleAlert } from "lucide-react";
import { cn } from "cn";
import { Separator } from "../../components/separator";
import { Shimmer } from "../../components/shimmer";

export type ConversationCompactionProps = ComponentPropsWithRef<"div"> & {
  status: "running" | "completed" | "failed";
};

export function ConversationCompaction({
  status,
  className,
  children,
  ...props
}: ConversationCompactionProps) {
  const label =
    status === "running" ? "正在压缩…" : status === "completed" ? "上下文已压缩" : "上下文压缩失败";
  const Icon = status === "failed" ? CircleAlert : Scissors;
  return (
    <div
      {...props}
      data-slot="conversation-compaction"
      data-status={status}
      className={cn(
        "flex min-w-0 items-center gap-3 py-3 text-xs text-muted-foreground",
        className,
      )}
    >
      <Separator className="min-w-0 flex-1" />
      <span role="status" className="flex shrink-0 items-center gap-2">
        <Icon aria-hidden="true" className="size-3.5" />
        {children ?? (status === "running" ? <Shimmer>{label}</Shimmer> : label)}
      </span>
      <Separator className="min-w-0 flex-1" />
    </div>
  );
}
