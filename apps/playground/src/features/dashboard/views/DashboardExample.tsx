import { useEffect, useRef } from "react";
import { Plus } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";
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
    <AppShell.Main
      ref={mainRef}
      className="overscroll-y-contain [scrollbar-gutter:stable]"
      tabIndex={-1}
      id="workspace-main"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-[44px] pt-[30px] pb-6 min-[1600px]:gap-9 min-[1600px]:pt-[44px] max-[1150px]:px-7 max-[900px]:pt-6 max-[600px]:gap-6 max-[600px]:px-5 max-[600px]:pt-6 max-[600px]:pb-4">
        <header className="mb-1 flex items-center justify-between gap-6">
          <div>
            <h1 className="text-[36px] leading-[1.3] font-normal tracking-[-0.045em] max-[600px]:text-[30px]">
              {headings[m.page][0]}
            </h1>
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
            <div className="grid grid-cols-[minmax(0,1.8fr)_minmax(280px,1fr)] gap-6 max-[1150px]:grid-cols-1">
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
        <footer className="flex justify-between gap-4 px-0 py-2 text-[11px] text-muted-foreground max-[600px]:flex-col max-[600px]:gap-[6px]">
          Linen / LumenUI<span>本地演示 · 更改不会保存</span>
        </footer>
      </div>
      <ProjectDialog
        open={m.createOpen}
        onOpenChange={m.setCreateOpen}
        onCreate={m.createProject}
        overlay={overlay}
      />
      <ProjectDetails model={m} overlay={overlay} />
    </AppShell.Main>
  );
}
