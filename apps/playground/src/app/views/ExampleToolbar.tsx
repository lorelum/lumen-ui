import { Moon, Sun, RotateCcw, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@lorelum/lum-ui/components/button";
import { themePresets } from "@lorelum/theme";

interface Props {
  dark: boolean;
  embedded?: boolean;
  onToggleMode: () => void;
  onReset: () => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

export function ExampleToolbar({
  dark,
  embedded = false,
  onToggleMode,
  onReset,
  sidebarCollapsed,
  onToggleSidebar,
}: Props) {
  return (
    <header className="example-toolbar">
      <div className="example-identity">
        <Button
          className="sidebar-toggle"
          variant="ghost"
          size="icon-sm"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? "展开侧边栏" : "收起侧边栏"}
          aria-expanded={!sidebarCollapsed}
          aria-controls="workspace-sidebar"
        >
          {sidebarCollapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
        </Button>
        <span className="example-wordmark mobile-wordmark">Lum UI</span>
        <span className="example-divider" aria-hidden="true" />
        <span className="example-caption">{themePresets[0].name}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="example-caption hidden sm:inline">Dashboard 示例</span>
        <Button variant="ghost" size="sm" onClick={onReset}>
          <RotateCcw data-icon="inline-start" />
          重置
        </Button>
        {!embedded && (
          <Button
            variant="secondary"
            size="icon-sm"
            onClick={onToggleMode}
            aria-label={dark ? "切换亮色模式" : "切换暗色模式"}
            aria-pressed={dark}
          >
            {dark ? <Sun /> : <Moon />}
          </Button>
        )}
      </div>
    </header>
  );
}
