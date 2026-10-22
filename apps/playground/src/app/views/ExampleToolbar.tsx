import { Moon, Sun, RotateCcw, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { themePresets } from "@lorelum/lumen-ui-theme";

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
    <header className="flex h-[72px] shrink-0 items-center justify-between gap-4 px-8 py-4 max-[600px]:h-16 max-[600px]:px-5 max-[600px]:py-3">
      <div className="flex items-center gap-[18px] max-[600px]:gap-3">
        <Button
          className="max-[900px]:hidden"
          variant="clear"
          color="default"
          size="icon-sm"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? "展开侧边栏" : "收起侧边栏"}
          aria-expanded={!sidebarCollapsed}
          aria-controls="workspace-sidebar"
        >
          {sidebarCollapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
        </Button>
        <span className="hidden text-xl font-semibold tracking-[-0.055em] max-[900px]:inline">
          LumenUI
        </span>
        <span className="h-4 w-px bg-border" aria-hidden="true" />
        <span className="text-xs text-muted-foreground">{themePresets[0].name}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden text-xs text-muted-foreground sm:inline">Dashboard 示例</span>
        <Button variant="clear" color="default" size="sm" onClick={onReset}>
          <RotateCcw data-icon="inline-start" />
          重置
        </Button>
        {!embedded && (
          <Button
            variant="glass"
            color="default"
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
