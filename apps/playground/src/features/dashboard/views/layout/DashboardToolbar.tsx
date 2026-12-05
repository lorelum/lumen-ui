import type { ReactNode } from "react";
import { Bell, PanelLeftClose, PanelLeftOpen, Plus, RotateCcw, Search } from "lucide-react";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Popup } from "@lorelum/lumen-ui/components/popup";
import type { DashboardPage } from "../../model/project";

const pageTitles: Record<DashboardPage, string> = {
  overview: "早上好，林予",
  projects: "团队项目",
  members: "团队成员",
  settings: "工作空间偏好",
};

interface DashboardToolbarProps {
  page: DashboardPage;
  query: string;
  onQueryChange: (value: string) => void;
  onCreateProject: () => void;
  onReset: () => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  overlay: HTMLElement | null;
  embedded?: boolean;
  children: ReactNode;
}

export function DashboardToolbar({
  page,
  query,
  onQueryChange,
  onCreateProject,
  onReset,
  sidebarCollapsed,
  onToggleSidebar,
  overlay,
  embedded = false,
  children,
}: DashboardToolbarProps) {
  const Heading = embedded ? "h3" : "h1";

  return (
    <div className="flex h-15 shrink-0 items-center justify-between gap-3 px-5 sm:px-7">
      <div className="flex min-w-0 items-center gap-2.5">
        <Button
          className="@max-[860px]:hidden"
          variant="clear"
          color="default"
          size="icon-sm"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? "展开侧边栏" : "收起侧边栏"}
          aria-expanded={!sidebarCollapsed}
          aria-controls="workspace-sidebar"
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="size-4" />
          ) : (
            <PanelLeftClose className="size-4" />
          )}
        </Button>
        <Heading className="truncate text-[17px] font-semibold tracking-[-0.025em] text-foreground">
          {pageTitles[page]}
        </Heading>
      </div>

      <div className="flex items-center gap-2">
        <Popup>
          <Popup.Trigger
            render={
              <Button variant="glass" color="default" size="icon-sm" aria-label="快捷筛选项目" />
            }
          >
            <Search className="size-3.5" />
          </Popup.Trigger>
          <Popup.Content align="end" portalContainer={overlay} className="w-64">
            <Popup.Title className="mb-2 text-xs">快速过滤项目</Popup.Title>
            <Input
              size="sm"
              placeholder="输入项目名或负责人…"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
            />
          </Popup.Content>
        </Popup>

        <Popup>
          <Popup.Trigger
            render={<Button variant="glass" color="default" size="icon-sm" aria-label="通知中心" />}
          >
            <span className="relative inline-flex">
              <Bell className="size-3.5" />
              <span className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-primary" />
            </span>
          </Popup.Trigger>
          <Popup.Content align="end" portalContainer={overlay} className="w-72">
            <div className="mb-2.5 flex items-center justify-between">
              <Popup.Title className="text-xs">最近动态</Popup.Title>
              <Badge variant="flat" color="primary" size="sm">
                2 条未读
              </Badge>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="rounded-xl bg-muted/65 p-2.5">
                <p className="font-medium text-foreground">陈序 完成了组件无障碍验收</p>
                <p className="mt-0.5 text-muted-foreground">设计系统 · 12 分钟前</p>
              </div>
              <div className="rounded-xl bg-muted/65 p-2.5">
                <p className="font-medium text-foreground">周禾 提交了统一登录评审单</p>
                <p className="mt-0.5 text-muted-foreground">统一账号登录 · 1 小时前</p>
              </div>
            </div>
          </Popup.Content>
        </Popup>

        <Button
          variant="clear"
          color="default"
          size="icon-sm"
          onClick={onReset}
          aria-label="重置示例数据"
          title="重置示例数据"
        >
          <RotateCcw className="size-3.5" />
        </Button>

        {children}

        <Button size="sm" onClick={onCreateProject}>
          <Plus data-icon="inline-start" className="size-3.5" />
          新建项目
        </Button>
      </div>
    </div>
  );
}
