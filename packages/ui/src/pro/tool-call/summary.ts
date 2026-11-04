import type { StatusState } from "../../components/status";
import type { ReactNode } from "react";
export interface ToolCallData {
  id: string;
  title: string;
  icon?: ReactNode;
  status: StatusState;
  summary?: string;
  actor?: string;
  hasDetails?: boolean;
}
export const toolCallStatusLabels: Record<StatusState, string> = {
  waiting: "等待中",
  running: "运行中",
  completed: "已完成",
  failed: "失败",
  cancelled: "已取消",
};
export function summarizeToolCalls(calls: readonly ToolCallData[]) {
  const counts: Record<StatusState, number> = {
    waiting: 0,
    running: 0,
    completed: 0,
    failed: 0,
    cancelled: 0,
  };
  for (const call of calls) counts[call.status] += 1;
  const attention = (["running", "waiting", "failed", "cancelled"] as const)
    .filter((status) => counts[status] > 0)
    .map((status) => `${toolCallStatusLabels[status]} ${counts[status]}`);
  return { counts, total: calls.length, text: attention.join(" · ") };
}
