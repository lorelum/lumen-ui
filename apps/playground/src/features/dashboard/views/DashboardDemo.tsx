import { useState, type ReactNode } from "react";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";
import { useDashboard } from "../view-models/use-dashboard";
import { DashboardExample } from "./DashboardExample";
import { DashboardToolbar } from "./layout/DashboardToolbar";
import { WorkspaceSidebar, MobileNavigation } from "./layout/WorkspaceSidebar";

export function DashboardDemo({ appearanceControl }: { appearanceControl: ReactNode }) {
  const model = useDashboard();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [overlay, setOverlay] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <AppShell className="group/application" data-sidebar-collapsed={sidebarCollapsed}>
        <AppShell.Navigation className="w-56 transition-[width] duration-(--control-motion-duration) ease-(--control-motion-easing) group-data-[sidebar-collapsed=true]/application:w-[76px] max-[900px]:hidden">
          <WorkspaceSidebar
            page={model.page}
            count={model.projects.length}
            collapsed={sidebarCollapsed}
          />
        </AppShell.Navigation>
        <AppShell.Header className="border-b border-border bg-background">
          <DashboardToolbar
            onReset={model.resetDemo}
            sidebarCollapsed={sidebarCollapsed}
            onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
          >
            {appearanceControl}
          </DashboardToolbar>
          <MobileNavigation page={model.page} />
        </AppShell.Header>
        <DashboardExample model={model} overlay={overlay} />
      </AppShell>
      <div ref={setOverlay} />
      <p className="sr-only" role="status">
        {model.notice}
      </p>
    </>
  );
}
