import type { Project } from "../../model/project";
import { members } from "../../model/demo-data";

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
    <dl className="metrics-strip" aria-label="工作空间统计">
      {data.map(({ label, value, note }) => (
        <div className="metric" key={label}>
          <dt>{label}</dt>
          <dd>
            {value}
            <span>{note}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
