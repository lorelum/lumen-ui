import { useState } from "react";
import { cn } from "cn";
import { defaultThemePreset, appearanceStyle } from "@lorelum/theme";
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
    <div
      className={cn("lorelum-ui", appearance.dark && "dark")}
      data-preset={defaultThemePreset}
      style={appearanceStyle(appearance.settings) as React.CSSProperties}
    >
      <div className="application-shell" data-sidebar-collapsed={sidebarCollapsed}>
        <WorkspaceSidebar
          page={model.page}
          count={model.projects.length}
          collapsed={sidebarCollapsed}
        />
        <div className="workspace-body">
          <div className="workspace-topbar">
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
    </div>
  );
}
