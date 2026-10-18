import { useEffect, useRef } from "react";
import { Plus } from "lucide-react";
import { Button } from "@lorelum/lum-ui/components/button";
import type { DashboardModel } from "../view-models/use-dashboard";
import { MetricCards } from "./overview/MetricCards";
import { ActivityChart } from "./overview/ActivityChart";
import { TaskList } from "./overview/TaskList";
import { ProjectTable } from "./projects/ProjectTable";
import { ProjectDialog } from "./projects/ProjectDialog";
import { ProjectDetails } from "./projects/ProjectDetails";
import { MembersView } from "./members/MembersView";
const headings = {
  overview: ["工作概览", "查看项目进度与个人待办。"],
  projects: ["团队项目", "查看、筛选和安排团队的工作。"],
  members: ["团队成员", "查看成员与项目分工。"],
};
export function DashboardExample({
  model: m,
  overlay,
}: {
  model: DashboardModel;
  overlay: HTMLElement | null;
}) {
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [m.page]);
  return (
    <main ref={mainRef} className="workspace-main" tabIndex={-1} id="workspace-main">
      <div className="workspace-content">
        <header className="page-heading">
          <div>
            <h1>{headings[m.page][0]}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{headings[m.page][1]}</p>
          </div>
          {m.page !== "members" && (
            <Button onClick={() => m.setCreateOpen(true)}>
              <Plus data-icon="inline-start" />
              新建项目
            </Button>
          )}
        </header>
        {m.page === "overview" && (
          <>
            <MetricCards projects={m.projects} />
            <div className="overview-grid">
              <ActivityChart range={m.range} onRangeChange={m.setRange} overlay={overlay} />
              <TaskList tasks={m.tasks} onToggle={m.toggleTask} />
            </div>
          </>
        )}
        {m.page === "members" ? (
          <MembersView projects={m.projects} />
        ) : (
          <ProjectTable model={m} overlay={overlay} />
        )}
        <footer className="page-footer">
          Linen / Lum UI<span>本地演示 · 更改不会保存</span>
        </footer>
      </div>
      <ProjectDialog
        open={m.createOpen}
        onOpenChange={m.setCreateOpen}
        onCreate={m.createProject}
        overlay={overlay}
      />
      <ProjectDetails model={m} overlay={overlay} />
    </main>
  );
}
