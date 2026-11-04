import { FileText, PanelLeft, Plus } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Sidebar } from "@lorelum/lumen-ui/pro/sidebar";

export default function SidebarControlled() {
  const [collapsed, setCollapsed] = useState(false);
  const [selected, setSelected] = useState("工作笔记");
  return (
    <div className="flex h-80 w-full max-w-2xl overflow-hidden rounded-xl border border-border">
      <Sidebar
        collapseMode="hidden"
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        aria-label="任务导航"
        style={{ "--sidebar-width": "18rem", "--sidebar-icon-width": "4.5rem" } as CSSProperties}
      >
        <Sidebar.Header>
          <Sidebar.Item
            icon={<Plus className="size-4" />}
            active={selected === "新会话"}
            onClick={() => setSelected("新会话")}
          >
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
      </Sidebar>
      <div className="min-w-0 flex-1 p-4">
        <Button
          variant="clear"
          color="default"
          size="icon-sm"
          aria-label={collapsed ? "展开侧栏" : "收起侧栏"}
          aria-expanded={!collapsed}
          onClick={() => setCollapsed(!collapsed)}
        >
          <PanelLeft aria-hidden="true" className="size-4" />
        </Button>
        <p className="mt-5 text-sm" aria-live="polite">
          {selected}
        </p>
      </div>
    </div>
  );
}
