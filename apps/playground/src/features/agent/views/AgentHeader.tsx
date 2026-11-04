import type { ReactNode } from "react";
import { PanelLeft, Plus } from "lucide-react";
import { PageHeader } from "@lorelum/lumen-ui/pro/page-header";
import { Button } from "@lorelum/lumen-ui/components/button";

export function AgentHeader({
  title,
  collapsed,
  onToggleSidebar,
  onNewConversation,
  appearanceControl,
}: {
  title: string;
  collapsed: boolean;
  onToggleSidebar: () => void;
  onNewConversation: () => void;
  appearanceControl: ReactNode;
}) {
  return (
    <PageHeader>
      <PageHeader.Leading>
        <Button
          variant="glass"
          color="default"
          size="icon-sm"
          aria-label={collapsed ? "展开侧栏" : "收起侧栏"}
          aria-expanded={!collapsed}
          onClick={onToggleSidebar}
        >
          <PanelLeft aria-hidden="true" className="size-4" />
        </Button>
      </PageHeader.Leading>
      <PageHeader.Content>
        <PageHeader.Title>{title}</PageHeader.Title>
      </PageHeader.Content>
      <PageHeader.Actions>
        <Button variant="glass" color="default" size="sm" onClick={onNewConversation}>
          <Plus data-icon="inline-start" />
          新会话
        </Button>
        {appearanceControl}
      </PageHeader.Actions>
    </PageHeader>
  );
}
