import { FileText, PanelLeft, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Sidebar, type SidebarCollapseMode } from "@lorelum/lumen-ui/pro/sidebar";
export default function SidebarModes() {
  const [mode, setMode] = useState<SidebarCollapseMode>("icon");
  const [collapsed, setCollapsed] = useState(false);
  const [selected, setSelected] = useState("工作笔记");
  return (
    <div className="w-full max-w-2xl space-y-3" data-sidebar-modes="">
      <div className="flex flex-wrap gap-2">
        {(
          [
            { value: "icon", label: "图标" },
            { value: "hidden", label: "完全隐藏" },
            { value: "none", label: "不收缩" },
          ] as const
        ).map((item) => (
          <Button
            key={item.value}
            size="sm"
            variant="flat"
            color="default"
            aria-pressed={mode === item.value}
            onClick={() => setMode(item.value)}
          >
            {item.label}
          </Button>
        ))}
      </div>
      <div className="flex h-80 overflow-hidden rounded-xl border border-border">
        <Sidebar
          collapseMode={mode}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          aria-label="模式示例导航"
        >
          <Sidebar.Header>
            <Sidebar.Trigger />
            <Sidebar.Item icon={<Plus className="size-4" />} onClick={() => setSelected("新会话")}>
              新会话
            </Sidebar.Item>
          </Sidebar.Header>
          <Sidebar.Content>
            <Sidebar.Group label="最近任务">
              <Sidebar.Item
                icon={<FileText className="size-4" />}
                active={selected === "工作笔记"}
                onClick={() => setSelected("工作笔记")}
              >
                工作笔记
              </Sidebar.Item>
            </Sidebar.Group>
          </Sidebar.Content>
          <Sidebar.Footer>
            <Sidebar.Item
              icon={<Settings className="size-4" />}
              active={selected === "设置"}
              onClick={() => setSelected("设置")}
            >
              设置
            </Sidebar.Item>
          </Sidebar.Footer>
        </Sidebar>
        <div className="min-w-0 flex-1 p-4" data-sidebar-demo-main="">
          <Button
            variant="clear"
            color="default"
            size="icon-sm"
            aria-label={collapsed && mode !== "none" ? "恢复侧栏" : "收起侧栏"}
            aria-expanded={!collapsed || mode === "none"}
            disabled={mode === "none"}
            onClick={() => setCollapsed(!collapsed)}
          >
            <PanelLeft aria-hidden="true" className="size-4" />
          </Button>
          <p className="mt-4 text-sm" aria-live="polite">
            {selected}
          </p>
        </div>
      </div>
    </div>
  );
}
