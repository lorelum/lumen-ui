import { useState, type ReactNode } from "react";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";
import { Conversation } from "@lorelum/lumen-ui/pro/conversation";
import { agentTasks, type AgentTask } from "../model/scenarios";
import { AgentNavigation } from "./AgentNavigation";
import { AgentHeader } from "./AgentHeader";
import { AgentComposer } from "./AgentComposer";
import { useAgentConversation } from "../hooks/useAgentConversation";
import { AgentMessages } from "./AgentMessages";

export function AgentDemo({ appearanceControl }: { appearanceControl: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [task, setTask] = useState<AgentTask>("new");
  const conversation = useAgentConversation(task);
  const selectTask = (next: AgentTask) => {
    if (next === "new") conversation.reset("new");
    setTask(next);
  };
  const title = agentTasks.find((item) => item.id === task)?.title ?? "新会话";
  return (
    <AppShell>
      <AppShell.Navigation>
        <AgentNavigation
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          task={task}
          onTaskChange={selectTask}
        />
      </AppShell.Navigation>
      <AppShell.Header>
        <AgentHeader
          title={title}
          collapsed={collapsed}
          onToggleSidebar={() => setCollapsed(!collapsed)}
          onNewConversation={() => selectTask("new")}
          appearanceControl={appearanceControl}
        />
      </AppShell.Header>
      <AppShell.Main scroll="panels">
        <Conversation key={task}>
          <Conversation.Content>
            <AgentMessages messages={conversation.messages} />
          </Conversation.Content>
          <Conversation.ScrollButton />
        </Conversation>
        <AgentComposer
          draft={conversation.draft}
          onDraftChange={conversation.setDraft}
          files={conversation.files}
          onFilesChange={conversation.setFiles}
          generating={conversation.generating}
          onSend={conversation.send}
          onStop={conversation.stop}
        />
      </AppShell.Main>
    </AppShell>
  );
}
