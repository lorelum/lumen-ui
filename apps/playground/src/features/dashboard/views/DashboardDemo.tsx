import { useState, type ReactNode } from "react";
import { cn } from "cn";
import type { ColorScheme } from "@lorelum/lumen-ui-theme";
import { Toast } from "@lorelum/lumen-ui/components/toast";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";
import { AtmosphericBackdrop } from "../../../app/views/AtmosphericBackdrop";
import { useDashboard } from "../view-models/use-dashboard";
import { DashboardExample } from "./DashboardExample";
import { DashboardToolbar } from "./layout/DashboardToolbar";
import { MobileNavigation, WorkspaceSidebar } from "./layout/WorkspaceSidebar";

export function DashboardDemo({
  appearanceControl = null,
  colorScheme = "blue",
  embedded = false,
}: {
  appearanceControl?: ReactNode;
  colorScheme?: ColorScheme;
  embedded?: boolean;
}) {
  const model = useDashboard({ syncHash: !embedded });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [localOverlay, setLocalOverlay] = useState<HTMLDivElement | null>(null);
  const overlay = embedded ? null : localOverlay;

  const content = (
    <>
      <AppShell
        className={cn(
          "group/application @container relative",
          embedded ? "h-full bg-transparent" : "isolate bg-background",
        )}
        data-sidebar-collapsed={sidebarCollapsed}
      >
        {!embedded && <AtmosphericBackdrop variant="sidebar" colorScheme={colorScheme} />}
        <AppShell.Navigation className="w-56 transition-[width] duration-(--control-motion-duration) ease-(--control-motion-easing) group-data-[sidebar-collapsed=true]/application:w-[72px] @max-[860px]:hidden">
          <WorkspaceSidebar
            page={model.page}
            count={model.projects.length}
            collapsed={sidebarCollapsed}
            embedded={embedded}
            onSelectPage={model.setPage}
          />
        </AppShell.Navigation>
        <AppShell.Header
          className={cn(
            "border-b border-border/60 bg-background",
            embedded && "rounded-tr-[20px] @max-[860px]:rounded-tl-[20px]",
          )}
        >
          <DashboardToolbar
            page={model.page}
            query={model.query}
            onQueryChange={model.setQuery}
            onCreateProject={() => model.setCreateOpen(true)}
            onReset={model.resetDemo}
            sidebarCollapsed={sidebarCollapsed}
            onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
            overlay={overlay}
            embedded={embedded}
          >
            {appearanceControl}
          </DashboardToolbar>
          <MobileNavigation page={model.page} onSelectPage={model.setPage} />
        </AppShell.Header>
        <DashboardExample model={model} overlay={overlay} />
      </AppShell>
      {!embedded && <div ref={setLocalOverlay} />}
      <p className="sr-only" role="status">
        {model.notice}
      </p>
    </>
  );

  if (embedded) return content;

  return <Toast.Provider placement="bottom-end">{content}</Toast.Provider>;
}
