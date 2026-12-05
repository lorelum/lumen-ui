import { useEffect, useRef } from "react";
import { Download } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Tabs } from "@lorelum/lumen-ui/components/tabs";
import { useToastManager } from "@lorelum/lumen-ui/components/toast";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";
import type { DashboardPage } from "../model/project";
import type { DashboardModel } from "../view-models/use-dashboard";
import { ActivityChart } from "./overview/ActivityChart";
import { MetricCards } from "./overview/MetricCards";
import { TaskList } from "./overview/TaskList";
import { VelocityBarChart } from "./overview/VelocityBarChart";
import { MembersView } from "./members/MembersView";
import { ProjectDetails } from "./projects/ProjectDetails";
import { ProjectDialog } from "./projects/ProjectDialog";
import { ProjectTable } from "./projects/ProjectTable";
import { SettingsView } from "./settings/SettingsView";

export function DashboardExample({
  model: m,
  overlay,
}: {
  model: DashboardModel;
  overlay: HTMLElement | null;
}) {
  const mainRef = useRef<HTMLElement>(null);
  const toast = useToastManager();

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [m.page]);

  return (
    <AppShell.Main
      ref={mainRef}
      className="overscroll-y-contain bg-background [scrollbar-gutter:stable]"
      tabIndex={-1}
      id="workspace-main"
    >
      <div className="mx-auto flex w-full max-w-[1260px] flex-col gap-5 px-5 pt-4 pb-8 sm:px-7">
        {/* Compact sub-header strip with pill Tabs & action */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tabs
            value={m.page}
            onValueChange={(value) => {
              if (
                value === "overview" ||
                value === "projects" ||
                value === "members" ||
                value === "settings"
              ) {
                m.setPage(value as DashboardPage);
              }
            }}
          >
            <Tabs.List aria-label="切换视图">
              <Tabs.Trigger value="overview">概览</Tabs.Trigger>
              <Tabs.Trigger value="projects">项目</Tabs.Trigger>
              <Tabs.Trigger value="members">成员</Tabs.Trigger>
              <Tabs.Trigger value="settings">偏好</Tabs.Trigger>
            </Tabs.List>
          </Tabs>

          <Button
            variant="glass"
            color="default"
            size="sm"
            onClick={() =>
              toast.add({
                title: "已导出周期报表",
                description: `包含 ${m.projects.length} 个项目与 ${m.tasks.length} 条待办快照。`,
                type: "info",
              })
            }
          >
            <Download data-icon="inline-start" className="size-3.5" />
            导出快照
          </Button>
        </div>

        {m.page === "overview" && (
          <>
            <MetricCards projects={m.projects} />
            <div className="grid gap-4 lg:grid-cols-2">
              <VelocityBarChart range={m.range} onRangeChange={m.setRange} overlay={overlay} />
              <ActivityChart range={m.range} />
            </div>
            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,1fr)]">
              <ProjectTable model={m} overlay={overlay} />
              <TaskList tasks={m.tasks} onToggle={m.toggleTask} />
            </div>
          </>
        )}

        {m.page === "projects" && <ProjectTable model={m} overlay={overlay} />}
        {m.page === "members" && <MembersView projects={m.projects} />}
        {m.page === "settings" && <SettingsView />}
      </div>

      <ProjectDialog
        open={m.createOpen}
        onOpenChange={m.setCreateOpen}
        onCreate={(draft) => {
          m.createProject(draft);
          toast.add({
            title: `已创建「${draft.name.trim()}」`,
            type: "success",
          });
        }}
        overlay={overlay}
      />
      <ProjectDetails model={m} overlay={overlay} />
    </AppShell.Main>
  );
}
