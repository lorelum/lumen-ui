import { TrendingDown, TrendingUp } from "lucide-react";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { Card } from "@lorelum/lumen-ui/components/card";
import { members } from "../../model/demo-data";
import type { Project } from "../../model/project";

export function MetricCards({ projects }: { projects: Project[] }) {
  const done = projects.reduce((sum, project) => sum + project.completedTasks, 0);
  const total = projects.reduce((sum, project) => sum + project.totalTasks, 0);
  const completionRate = total > 0 ? Math.round((done / total) * 100) : 0;
  const activeCount = projects.filter((p) => p.status === "active").length;
  const reviewCount = projects.filter((p) => p.status === "review").length;
  const onlineCount = members.filter((m) => m.online).length;

  const cards = [
    {
      label: "已完成任务",
      value: done.toLocaleString(),
      delta: "+12.4%",
      positive: true,
    },
    {
      label: "整体交付率",
      value: `${completionRate}%`,
      delta: "+3.8%",
      positive: true,
    },
    {
      label: "待评审项目",
      value: String(reviewCount),
      delta: "-2.1%",
      positive: false,
    },
    {
      label: "进行中 / 在线",
      value: `${activeCount} / ${onlineCount}`,
      delta: "+4.2%",
      positive: true,
    },
  ] as const;

  return (
    <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4" aria-label="工作空间关键指标">
      {cards.map((item) => (
        <Card
          key={item.label}
          className="rounded-2xl border border-border/60 bg-card/90 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
        >
          <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="text-2xl font-semibold tracking-[-0.03em] tabular-nums text-foreground sm:text-[26px]">
              {item.value}
            </span>
            <Badge
              variant="flat"
              size="sm"
              color={item.positive ? "success" : "danger"}
              className="font-mono text-[11px]"
            >
              {item.positive ? (
                <TrendingUp className="size-3" aria-hidden="true" />
              ) : (
                <TrendingDown className="size-3" aria-hidden="true" />
              )}
              {item.delta}
            </Badge>
          </div>
        </Card>
      ))}
    </div>
  );
}
