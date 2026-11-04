import { FileText, MessageSquare, Plus } from "lucide-react";
import { Sidebar } from "@lorelum/lumen-ui/pro/sidebar";
import { agentTasks, type AgentTask } from "../model/scenarios";

export function AgentNavigation({
  collapsed,
  onCollapsedChange,
  task,
  onTaskChange,
}: {
  collapsed: boolean;
  onCollapsedChange: (value: boolean) => void;
  task: AgentTask;
  onTaskChange: (task: AgentTask) => void;
}) {
  return (
    <Sidebar
      collapseMode="icon"
      collapsed={collapsed}
      onCollapsedChange={onCollapsedChange}
      aria-label="Agent 任务"
    >
      <Sidebar.Header>
        <Sidebar.Item
          icon={<Plus className="size-4" />}
          active={task === "new"}
          onClick={() => onTaskChange("new")}
        >
          新会话
        </Sidebar.Item>
      </Sidebar.Header>
      <Sidebar.Content>
        <Sidebar.Group label="最近任务">
          {agentTasks.map((item) => (
            <Sidebar.Item
              key={item.id}
              icon={
                item.id === "release" ? (
                  <FileText className="size-4" />
                ) : (
                  <MessageSquare className="size-4" />
                )
              }
              active={task === item.id}
              onClick={() => onTaskChange(item.id)}
            >
              {item.title}
            </Sidebar.Item>
          ))}
        </Sidebar.Group>
      </Sidebar.Content>
    </Sidebar>
  );
}
