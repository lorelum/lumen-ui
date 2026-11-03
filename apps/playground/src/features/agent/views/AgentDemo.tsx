import { useState, type ReactNode } from "react";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";
import { agentTasks, taskMessages, type AgentTask } from "../model/scenarios";
import { AgentNavigation } from "./AgentNavigation";
import { AgentHeader } from "./AgentHeader";
import { AgentMessages } from "./AgentMessages";

export function AgentDemo({ appearanceControl }: { appearanceControl: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [task, setTask] = useState<AgentTask>("new");
  const title = agentTasks.find((item) => item.id === task)?.title ?? "新会话";
  return (
    <AppShell>
      <AppShell.Navigation>
        <AgentNavigation
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          task={task}
          onTaskChange={setTask}
        />
      </AppShell.Navigation>
      <AppShell.Header>
        <AgentHeader
          title={title}
          collapsed={collapsed}
          onToggleSidebar={() => setCollapsed(!collapsed)}
          onNewConversation={() => setTask("new")}
          appearanceControl={appearanceControl}
        />
      </AppShell.Header>
      <AppShell.Main>
        <AgentMessages messages={taskMessages[task]} />
      </AppShell.Main>
    </AppShell>
  );
}
