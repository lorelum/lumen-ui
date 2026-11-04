import { Pencil, X } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import type { QueuedPrompt } from "../hooks/useAgentConversation";
export function AgentQueue({
  items,
  paused,
  canEdit,
  onEdit,
  onRemove,
  onResume,
}: {
  items: readonly QueuedPrompt[];
  paused: boolean;
  canEdit: boolean;
  onEdit: (id: string) => void;
  onRemove: (id: string) => void;
  onResume: () => void;
}) {
  if (!items.length) return null;
  return (
    <div className="mb-2 space-y-1 px-2">
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          {paused ? "待发任务已暂停" : "等待当前任务完成"} · {items.length}
        </span>
        {paused && (
          <Button variant="flat" color="default" size="sm" onClick={onResume}>
            继续待发任务
          </Button>
        )}
      </div>
      {items.map((item, index) => (
        <div key={item.id} className="flex items-center gap-2 text-sm">
          <span className="text-xs text-muted-foreground">{index + 1}</span>
          <span className="min-w-0 flex-1 truncate">
            {item.text || `${item.files.length} 个附件`}
          </span>
          <Button
            variant="flat"
            color="default"
            size="icon-xs"
            aria-label="编辑待发任务"
            disabled={!canEdit}
            onClick={() => onEdit(item.id)}
          >
            <Pencil />
          </Button>
          <Button
            variant="flat"
            color="default"
            size="icon-xs"
            aria-label="移除待发任务"
            onClick={() => onRemove(item.id)}
          >
            <X />
          </Button>
        </div>
      ))}
      {!canEdit && (
        <p className="text-xs text-muted-foreground">发送或清空当前草稿后可编辑待发任务。</p>
      )}
    </div>
  );
}
