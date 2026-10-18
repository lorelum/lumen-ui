import { LayoutGrid, FolderKanban, Users } from "lucide-react";
import { cn } from "cn";
import { Avatar, AvatarFallback } from "@lorelum/lum-ui/components/avatar";
import { Separator } from "@lorelum/lum-ui/components/separator";
import type { DashboardPage } from "../../model/project";

const navigation = [
  { id: "overview", label: "工作概览", icon: LayoutGrid },
  { id: "projects", label: "项目", icon: FolderKanban },
  { id: "members", label: "团队成员", icon: Users },
] as const;

export function WorkspaceSidebar({
  page,
  count,
  collapsed,
}: {
  page: DashboardPage;
  count: number;
  collapsed: boolean;
}) {
  return (
    <aside className="workspace-sidebar" id="workspace-sidebar" aria-label="工作空间侧边栏">
      <div className="sidebar-brand" aria-label="Lum UI">
        <span className="example-wordmark" aria-hidden="true">
          {collapsed ? "L" : "Lum UI"}
        </span>
      </div>
      <div className="sidebar-content">
        <div className="workspace-identity">
          <div>
            <p className="font-medium">林间工作室</p>
            <p className="mt-0.5 text-xs text-muted-foreground">团队工作空间</p>
          </div>
        </div>
        <Separator />
        <p className="sidebar-group-label">工作空间</p>
        <nav aria-label="工作空间导航" className="flex flex-col gap-1">
          {navigation.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-label={id === "projects" ? `${label}，${count} 个项目` : label}
              title={collapsed ? label : undefined}
              aria-current={page === id ? "page" : undefined}
              className={cn("sidebar-link", page === id && "is-active")}
            >
              <Icon className="size-[18px]" strokeWidth={1.6} aria-hidden="true" />
              <span className="sidebar-label">{label}</span>
              {id === "projects" && (
                <span className="sidebar-label ml-auto text-xs tabular-nums text-muted-foreground">
                  {count}
                </span>
              )}
            </a>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-4 pt-12">
          <Separator />
          <div className="sidebar-profile" title={collapsed ? "林予 · 产品设计" : undefined}>
            <Avatar>
              <AvatarFallback>予</AvatarFallback>
            </Avatar>
            <div className="sidebar-label min-w-0 flex-1">
              <p className="text-sm font-medium">林予</p>
              <p className="mt-0.5 text-xs text-muted-foreground">产品设计</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function MobileNavigation({ page }: { page: DashboardPage }) {
  return (
    <nav className="mobile-navigation" aria-label="工作空间导航">
      {navigation.map(({ id, label, icon: Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={page === id ? "page" : undefined}
          className={cn("sidebar-link", page === id && "is-active")}
        >
          <Icon className="size-4" />
          {label}
        </a>
      ))}
    </nav>
  );
}
