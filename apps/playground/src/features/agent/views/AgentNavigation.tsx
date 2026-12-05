import { FileText, MessageSquare, Plus } from "lucide-react";
import { Avatar } from "@lorelum/lumen-ui/components/avatar";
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
      variant="plain"
      collapseMode="icon"
      collapsed={collapsed}
      onCollapsedChange={onCollapsedChange}
      aria-label="Agent 任务"
    >
      <Sidebar.Header>
        <div className="mb-2 flex items-center gap-2.5 px-2 py-1">
          <Avatar size="sm" color="#2296f8">
            <Avatar.Artwork paused aria-label="Lumen Agent" />
          </Avatar>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-foreground">Lumen Agent</p>
              <p className="truncate text-[10px] text-muted-foreground">工作台演示</p>
            </div>
          )}
        </div>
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
