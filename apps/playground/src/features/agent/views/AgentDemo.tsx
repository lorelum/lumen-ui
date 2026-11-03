import { useState, type ReactNode } from "react";
import { FileText, MessageSquare, Plus } from "lucide-react";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";
import { Sidebar } from "@lorelum/lumen-ui/pro/sidebar";

export function AgentDemo({ appearanceControl }: { appearanceControl: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [task, setTask] = useState("new");
  return (
    <AppShell>
      <AppShell.Navigation>
        <Sidebar collapsed={collapsed} onCollapsedChange={setCollapsed} aria-label="Agent 任务">
          <Sidebar.Header>
            <Sidebar.Trigger />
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
      <AppShell.Header className="flex h-[72px] items-center justify-end px-6">
        {appearanceControl}
      </AppShell.Header>
      <AppShell.Main />
    </AppShell>
  );
}
