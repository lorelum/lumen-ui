import { useState, type ReactNode } from "react";
import { FileText, MessageSquare, PanelLeft, Plus } from "lucide-react";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";
import { Sidebar } from "@lorelum/lumen-ui/pro/sidebar";
import { PageHeader } from "@lorelum/lumen-ui/pro/page-header";
import { Button } from "@lorelum/lumen-ui/components/button";

export function AgentDemo({ appearanceControl }: { appearanceControl: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [task, setTask] = useState("new");
  const title =
    task === "release" ? "整理发布说明" : task === "research" ? "核对设计资料" : "新会话";
  return (
    <AppShell>
      <AppShell.Navigation>
        <Sidebar collapsed={collapsed} onCollapsedChange={setCollapsed} aria-label="Agent 任务">
          <Sidebar.Header>
            <Sidebar.Item
              icon={<Plus className="size-4" />}
              active={task === "new"}
              onClick={() => setTask("new")}
            >
              新会话
            </Sidebar.Item>
          </Sidebar.Header>
          <Sidebar.Content>
            <Sidebar.Group label="最近任务">
              <Sidebar.Item
                icon={<FileText className="size-4" />}
                active={task === "release"}
                onClick={() => setTask("release")}
              >
                整理发布说明
              </Sidebar.Item>
              <Sidebar.Item
                icon={<MessageSquare className="size-4" />}
                active={task === "research"}
                onClick={() => setTask("research")}
              >
                核对设计资料
              </Sidebar.Item>
            </Sidebar.Group>
          </Sidebar.Content>
        </Sidebar>
      </AppShell.Navigation>
      <AppShell.Header>
        <PageHeader>
          <PageHeader.Leading>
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
          </PageHeader.Leading>
          <PageHeader.Content>
            <PageHeader.Title>{title}</PageHeader.Title>
          </PageHeader.Content>
          <PageHeader.Actions>
            <Button variant="clear" color="default" size="sm" onClick={() => setTask("new")}>
              <Plus data-icon="inline-start" />
              新会话
            </Button>
            {appearanceControl}
          </PageHeader.Actions>
        </PageHeader>
      </AppShell.Header>
      <AppShell.Main />
    </AppShell>
  );
}
