import { useState } from "react";
import { cn } from "cn";
import { LumenProvider, appearanceStyle } from "@lorelum/lumen-ui/themes";
import { useAppearance } from "./app/model/use-appearance";
import { ExampleToolbar } from "./app/views/ExampleToolbar";
import { useDashboard } from "./features/dashboard/view-models/use-dashboard";
import { DashboardExample } from "./features/dashboard/views/DashboardExample";
import {
  WorkspaceSidebar,
  MobileNavigation,
} from "./features/dashboard/views/layout/WorkspaceSidebar";

export function App() {
  const appearance = useAppearance();
  const model = useDashboard();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [overlay, setOverlay] = useState<HTMLDivElement | null>(null);
  return (
    <LumenProvider
      mode={appearance.settings.mode}
      className={cn(
        "h-[100dvh] overflow-hidden bg-background text-foreground antialiased",
        "[&_button]:[-webkit-tap-highlight-color:transparent] [&_a]:[-webkit-tap-highlight-color:transparent] [&_input]:[-webkit-tap-highlight-color:transparent]",
        "motion-reduce:[&_*]:animate-none motion-reduce:[&_*::before]:animate-none motion-reduce:[&_*::after]:animate-none",
        "motion-reduce:[&_*]:transition-none motion-reduce:[&_*::before]:transition-none motion-reduce:[&_*::after]:transition-none",
      )}
      style={appearanceStyle(appearance.settings) as React.CSSProperties}
    >
      <div
        className={cn(
          "group/application grid h-full min-h-0 grid-cols-[224px_minmax(0,1fr)] transition-[grid-template-columns] duration-[180ms] ease-[ease]",
          "data-[sidebar-collapsed=true]:grid-cols-[76px_minmax(0,1fr)]",
          "max-[900px]:grid-cols-1 max-[900px]:data-[sidebar-collapsed=true]:grid-cols-1",
        )}
        data-sidebar-collapsed={sidebarCollapsed}
      >
        <WorkspaceSidebar
          page={model.page}
          count={model.projects.length}
          collapsed={sidebarCollapsed}
        />
        <div className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden">
          <div className="shrink-0 border-b border-border bg-background">
            <ExampleToolbar
              embedded={appearance.embedded}
              dark={appearance.dark}
              onToggleMode={appearance.toggleMode}
              onReset={model.resetDemo}
              sidebarCollapsed={sidebarCollapsed}
              onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
            />
            <MobileNavigation page={model.page} />
          </div>
          <DashboardExample model={model} overlay={overlay} />
        </div>
      </div>
      <div ref={setOverlay} />
      <p className="sr-only" role="status">
        {model.notice}
      </p>
    </LumenProvider>
  );
}
