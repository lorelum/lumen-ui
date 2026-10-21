import type { Project } from "../../model/project";
import { members } from "../../model/demo-data";
import { cn } from "cn";

export function MetricCards({ projects }: { projects: Project[] }) {
  const done = projects.reduce((sum, project) => sum + project.completedTasks, 0);
  const total = projects.reduce((sum, project) => sum + project.totalTasks, 0);
  const data = [
    {
      label: "进行中",
      value: projects.filter((p) => p.status === "active").length,
      note: `${projects.length} 个项目`,
    },
    { label: "已完成任务", value: done, note: `共 ${total} 项任务` },
    {
      label: "等待评审",
      value: projects.filter((p) => p.status === "review").length,
      note: "个项目待确认",
    },
    {
      label: "团队成员",
      value: members.length,
      note: `${members.filter((m) => m.online).length} 位在线`,
    },
  ];
  return (
    <dl
      className="grid grid-cols-4 rounded-[calc(var(--radius)+8px)] bg-muted px-2 py-[30px] max-[600px]:grid-cols-2 max-[600px]:gap-y-[26px] max-[600px]:px-1 max-[600px]:py-6"
      aria-label="工作空间统计"
    >
      {data.map(({ label, value, note }, index) => (
        <div
          className={cn(
            "px-7 max-[1150px]:px-5",
            index > 0 && "border-l border-input",
            index === 2 && "max-[600px]:border-l-0",
          )}
          key={label}
        >
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="mt-[15px] text-[40px] leading-none font-normal tracking-[-0.055em] tabular-nums max-[600px]:text-4xl">
            {value}
            <span className="mt-3 block text-[11px] leading-[1.5] tracking-normal text-muted-foreground">
              {note}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
