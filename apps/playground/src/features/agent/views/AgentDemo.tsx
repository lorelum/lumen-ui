import { useState, type ReactNode } from "react";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";
import { Conversation } from "@lorelum/lumen-ui/pro/conversation";
import { agentTasks, type AgentTask } from "../model/scenarios";
import { agentModels, type DemoModel } from "../model/models";
import { AgentNavigation } from "./AgentNavigation";
import { AgentHeader } from "./AgentHeader";
import type { AgentInspection } from "../model/inspection";
import { AgentInspector } from "./AgentInspector";
import { AgentComposer } from "./AgentComposer";
import { useAgentConversation } from "../hooks/useAgentConversation";
import { AgentMessages } from "./AgentMessages";
import { AgentBackdrop } from "./AgentBackdrop";

export function AgentDemo({ appearanceControl }: { appearanceControl: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [task, setTask] = useState<AgentTask>("new");
  const [model, setModel] = useState<DemoModel | null>(agentModels[0]);
  const [inspection, setInspection] = useState<AgentInspection | null>(null);
  const conversation = useAgentConversation(task, model?.name ?? agentModels[0].name);
  const selectTask = (next: AgentTask) => {
    if (next === "new") conversation.reset("new");
    setInspection(null);
    setTask(next);
  };
  const title = agentTasks.find((item) => item.id === task)?.title ?? "新会话";
  return (
    <AppShell className="relative isolate">
      <AppShell.Navigation className="relative">
        <AgentBackdrop region="navigation" />
        <AgentNavigation
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          task={task}
          onTaskChange={selectTask}
        />
      </AppShell.Navigation>
      <AppShell.Header className="relative">
        <AgentBackdrop region="header" />
        <AgentHeader
          title={title}
          collapsed={collapsed}
          onToggleSidebar={() => setCollapsed(!collapsed)}
          onNewConversation={() => selectTask("new")}
          appearanceControl={appearanceControl}
        />
      </AppShell.Header>
      <AppShell.Main scroll="panels" className="relative">
        <AgentBackdrop region="conversation" />
        <Conversation key={task}>
          <Conversation.Content>
            <AgentMessages
              messages={conversation.messages}
              inspection={inspection}
              onInspect={setInspection}
              onConfirm={conversation.confirm}
              onAnswerQuestion={conversation.answerQuestion}
              onRetryTool={conversation.retryTool}
            />
          </Conversation.Content>
          <Conversation.ScrollButton />
        </Conversation>
        <AgentComposer
          model={model}
          onModelChange={setModel}
          draft={conversation.draft}
          onDraftChange={conversation.setDraft}
          files={conversation.files}
          onFilesChange={conversation.setFiles}
          generating={conversation.generating}
          onSend={conversation.send}
          onStop={conversation.stop}
        />
      </AppShell.Main>
      {inspection && (
        <AppShell.Aside className="relative p-3 pl-0">
          <AgentBackdrop region="inspector" />
          <AgentInspector inspection={inspection} onClose={() => setInspection(null)} />
        </AppShell.Aside>
      )}
    </AppShell>
  );
}
