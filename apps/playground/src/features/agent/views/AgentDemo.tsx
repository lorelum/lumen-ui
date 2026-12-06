import { useState, type ReactNode } from "react";
import { cn } from "cn";
import type { ColorScheme } from "@lorelum/lumen-ui-theme";
import { useLumenTheme } from "@lorelum/lumen-ui/themes";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";
import { agentTasks, type AgentTask } from "../model/scenarios";
import { initialSettings } from "../model/models";
import { AgentNavigation } from "./AgentNavigation";
import { AgentHeader } from "./AgentHeader";
import type { AgentInspection } from "../model/inspection";
import { AgentInspector } from "./AgentInspector";
import { AgentComposer } from "./AgentComposer";
import { useAgentConversation } from "../hooks/useAgentConversation";
import { AgentMessages } from "./AgentMessages";
import { AgentBackdrop } from "./AgentBackdrop";

export function AgentDemo({
  appearanceControl = null,
  colorScheme = "blue",
  embedded = false,
}: {
  appearanceControl?: ReactNode;
  colorScheme?: ColorScheme;
  embedded?: boolean;
}) {
  const { materialMode } = useLumenTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [task, setTask] = useState<AgentTask>("release");
  const [settings, setSettings] = useState(initialSettings);
  const [inspection, setInspection] = useState<AgentInspection | null>(null);
  const conversation = useAgentConversation(task, settings);
  const selectTask = (next: AgentTask) => {
    conversation.reset(next);
    setInspection(null);
    setTask(next);
  };
  const title = agentTasks.find((item) => item.id === task)?.title ?? "新会话";
  return (
    <AppShell
      className={cn(
        "@container relative",
        embedded ? "h-full bg-transparent" : "isolate bg-background",
      )}
    >
      {!embedded && <AgentBackdrop region="shell" colorScheme={colorScheme} />}
      <AppShell.Navigation
        className={cn(
          "relative border-r",
          materialMode === "flat"
            ? "border-border bg-sidebar"
            : materialMode === "reduced"
              ? "border-black/[0.08] bg-white/94 dark:border-white/[0.1] dark:bg-zinc-950/94"
              : "border-black/[0.06] bg-white/54 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-xl dark:border-white/[0.08] dark:bg-zinc-950/54 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
          embedded && "rounded-tl-[20px]",
        )}
      >
        <AgentNavigation
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          task={task}
          onTaskChange={selectTask}
        />
      </AppShell.Navigation>
      <AppShell.Header
        className={cn(
          "relative border-b border-border/60 bg-background",
          embedded && "overflow-hidden rounded-tr-[20px]",
        )}
      >
        <AgentHeader
          title={title}
          collapsed={collapsed}
          onToggleSidebar={() => setCollapsed(!collapsed)}
          onNewConversation={() => selectTask("new")}
          appearanceControl={appearanceControl}
          embedded={embedded}
        />
      </AppShell.Header>
      <AppShell.Main scroll="panels" className="relative bg-background">
        <AgentMessages
          key={task}
          messages={conversation.messages}
          inspection={inspection}
          onInspect={setInspection}
          onConfirm={conversation.confirm}
          onAnswerQuestion={conversation.answerQuestion}
        />
        <AgentComposer
          settings={settings}
          onSettingsChange={setSettings}
          draft={conversation.draft}
          onDraftChange={conversation.setDraft}
          files={conversation.files}
          onFilesChange={conversation.setFiles}
          generating={conversation.generating}
          onSend={conversation.send}
          onStop={conversation.stop}
          queue={conversation.queue}
          queuePaused={conversation.queuePaused}
          onRemoveQueued={conversation.removeQueued}
          onResumeQueue={conversation.resumeQueue}
          onEditQueued={(id) => {
            const restored = conversation.editQueued(id);
            if (restored) setSettings(restored);
          }}
        />
      </AppShell.Main>
      {inspection && (
        <AppShell.Aside className="relative bg-background p-3 pl-0">
          <AgentInspector inspection={inspection} onClose={() => setInspection(null)} />
        </AppShell.Aside>
      )}
    </AppShell>
  );
}
