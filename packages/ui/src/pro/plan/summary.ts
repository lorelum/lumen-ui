import type { StatusState } from "../../components/status";

export interface PlanStepData {
  id: string;
  title: string;
  status: StatusState;
  description?: string;
}

export const planStatusLabels: Record<StatusState, string> = {
  waiting: "等待中",
  running: "运行中",
  completed: "已完成",
  failed: "失败",
  cancelled: "已取消",
};

export function summarizePlan(steps: readonly PlanStepData[]) {
  const counts: Record<StatusState, number> = {
    waiting: 0,
    running: 0,
    completed: 0,
    failed: 0,
    cancelled: 0,
  };
  const running: PlanStepData[] = [];
  for (const step of steps) {
    counts[step.status] += 1;
    if (step.status === "running") running.push(step);
  }
  const total = steps.length;
  let text: string;
  if (total === 0) text = "暂无步骤";
  else if (counts.completed === total) text = `已完成 ${total} 项`;
  else if (counts.waiting === total) text = `${total} 项等待`;
  else if (counts.cancelled === total) text = `已取消 ${total} 项`;
  else {
    const labels = [
      counts.completed > 0 ? `已完成 ${counts.completed}/${total} 项` : `${total} 项步骤`,
    ];
    if (counts.failed) labels.push(`失败 ${counts.failed} 项`);
    if (counts.cancelled) labels.push(`已取消 ${counts.cancelled} 项`);
    if (!running.length && counts.waiting) labels.push(`等待 ${counts.waiting} 项`);
    text = labels.join(" · ");
  }
  const current = running.length
    ? `正在：${running[0]!.title}${running.length > 1 ? ` · 另有 ${running.length - 1} 项进行中` : ""}`
    : undefined;
  // This chooses a display glyph only; it is not a new execution state.
  const indicator: StatusState | undefined =
    total === 0
      ? undefined
      : running.length
        ? "running"
        : counts.failed
          ? "failed"
          : counts.waiting
            ? "waiting"
            : counts.completed === total
              ? "completed"
              : "cancelled";
  return { counts, total, running, text, current, indicator };
}
