import { LayoutGrid, FolderKanban, Users } from "lucide-react";
import { cn } from "cn";
import { Avatar, AvatarFallback } from "@lorelum/lumen-ui/components/avatar";
import { Separator } from "@lorelum/lumen-ui/components/separator";
import type { DashboardPage } from "../../model/project";

const navigation = [
  { id: "overview", label: "工作概览", icon: LayoutGrid },
  { id: "projects", label: "项目", icon: FolderKanban },
  { id: "members", label: "团队成员", icon: Users },
] as const;
const navigationLinkClassName =
  "flex items-center gap-[11px] rounded-full px-[14px] py-[11px] text-[13px] whitespace-nowrap text-sidebar-foreground transition-[background-color,color] duration-150 hover:bg-muted hover:text-foreground group-data-[sidebar-collapsed=true]/application:justify-center group-data-[sidebar-collapsed=true]/application:p-[13px]";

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
    <aside
      className="flex h-full min-h-0 flex-col overflow-hidden border-r border-border bg-sidebar max-[900px]:hidden"
      id="workspace-sidebar"
      aria-label="工作空间侧边栏"
    >
      <div
        className="flex h-[72px] shrink-0 items-center whitespace-nowrap px-8 group-data-[sidebar-collapsed=true]/application:justify-center group-data-[sidebar-collapsed=true]/application:px-0"
        aria-label="LumenUI"
      >
        <span className="text-xl font-semibold tracking-[-0.055em]" aria-hidden="true">
          {collapsed ? "L" : "LumenUI"}
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-5 pt-8 pb-6 group-data-[sidebar-collapsed=true]/application:px-[14px]">
        <div className="flex items-center gap-3 px-3 pb-7 text-sm group-data-[sidebar-collapsed=true]/application:hidden">
          <div>
            <p className="font-medium">林间工作室</p>
            <p className="mt-0.5 text-xs text-muted-foreground">团队工作空间</p>
          </div>
        </div>
        <Separator className="group-data-[sidebar-collapsed=true]/application:mb-6" />
        <p className="mx-3 mt-7 mb-3 text-[11px] text-muted-foreground group-data-[sidebar-collapsed=true]/application:hidden">
          工作空间
        </p>
        <nav aria-label="工作空间导航" className="flex flex-col gap-1">
          {navigation.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-label={id === "projects" ? `${label}，${count} 个项目` : label}
              title={collapsed ? label : undefined}
              aria-current={page === id ? "page" : undefined}
              className={cn(
                navigationLinkClassName,
                page === id &&
                  "bg-accent font-medium text-accent-foreground hover:bg-accent hover:text-accent-foreground",
              )}
            >
              <Icon className="size-[18px]" strokeWidth={1.6} aria-hidden="true" />
              <span className="group-data-[sidebar-collapsed=true]/application:hidden">
                {label}
              </span>
              {id === "projects" && (
                <span className="ml-auto text-xs tabular-nums text-muted-foreground group-data-[sidebar-collapsed=true]/application:hidden">
                  {count}
                </span>
              )}
            </a>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-4 pt-12">
          <Separator />
          <div
            className="flex items-center gap-3 px-2 group-data-[sidebar-collapsed=true]/application:justify-center group-data-[sidebar-collapsed=true]/application:px-0"
            title={collapsed ? "林予 · 产品设计" : undefined}
          >
            <Avatar>
              <AvatarFallback>予</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 group-data-[sidebar-collapsed=true]/application:hidden">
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
    <nav
      className="hidden gap-2 overflow-x-auto px-5 py-2 max-[900px]:flex"
      aria-label="工作空间导航"
    >
      {navigation.map(({ id, label, icon: Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={page === id ? "page" : undefined}
          className={cn(
            navigationLinkClassName,
            page === id &&
              "bg-accent font-medium text-accent-foreground hover:bg-accent hover:text-accent-foreground",
          )}
        >
          <Icon className="size-4" />
          {label}
        </a>
      ))}
    </nav>
  );
}
