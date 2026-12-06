import { FolderKanban, LayoutGrid, SlidersHorizontal, Users } from "lucide-react";
import { cn } from "cn";
import { Avatar } from "@lorelum/lumen-ui/components/avatar";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { useLumenTheme } from "@lorelum/lumen-ui/themes";
import type { DashboardPage } from "../../model/project";

const navigation = [
  { id: "overview", label: "工作概览", icon: LayoutGrid },
  { id: "projects", label: "项目推进", icon: FolderKanban },
  { id: "members", label: "团队成员", icon: Users, badge: "New" },
  { id: "settings", label: "偏好设置", icon: SlidersHorizontal },
] as const;

const linkBase =
  "flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium whitespace-nowrap text-foreground/70 transition-colors hover:bg-black/[0.04] hover:text-foreground dark:hover:bg-white/[0.06] group-data-[sidebar-collapsed=true]/application:justify-center group-data-[sidebar-collapsed=true]/application:px-0";

export function WorkspaceSidebar({
  page,
  count,
  collapsed,
  embedded = false,
  onSelectPage,
}: {
  page: DashboardPage;
  count: number;
  collapsed: boolean;
  embedded?: boolean;
  onSelectPage: (page: DashboardPage) => void;
}) {
  const { materialMode } = useLumenTheme();
  return (
    <aside
      className={cn(
        "flex h-full min-h-0 flex-col overflow-hidden border-r @max-[860px]:hidden",
        materialMode === "flat"
          ? "border-border bg-sidebar"
          : materialMode === "reduced"
            ? "border-black/[0.08] bg-white/94 dark:border-white/[0.1] dark:bg-zinc-950/94"
            : "border-black/[0.06] bg-white/54 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-xl dark:border-white/[0.08] dark:bg-zinc-950/54 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
        embedded && "rounded-tl-[20px]",
      )}
      id="workspace-sidebar"
      aria-label="工作空间侧边栏"
    >
      {/* Profile header echoing HeroUI frosted atmospheric rail */}
      <div className="flex h-[68px] shrink-0 items-center gap-3 px-4 group-data-[sidebar-collapsed=true]/application:justify-center group-data-[sidebar-collapsed=true]/application:px-0">
        <Avatar size="default" color="primary">
          <Avatar.Artwork paused aria-label="林予" />
        </Avatar>
        <div className="min-w-0 flex-1 group-data-[sidebar-collapsed=true]/application:hidden">
          <p className="truncate text-[13px] font-semibold tracking-tight text-foreground">林予</p>
          <p className="truncate text-[11px] text-muted-foreground">产品设计 · Admin</p>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pt-2 pb-4">
        <nav aria-label="工作空间导航" className="flex flex-col gap-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = page === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-lumen-action=""
                title={collapsed ? item.label : undefined}
                aria-current={active ? "page" : undefined}
                onClick={() => onSelectPage(item.id)}
                className={cn(
                  linkBase,
                  active &&
                    "bg-white/80 text-foreground shadow-[0_1px_3px_rgba(0,0,0,0.06)] dark:bg-white/[0.11] dark:text-foreground",
                )}
              >
                <Icon className="size-[16px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="group-data-[sidebar-collapsed=true]/application:hidden">
                  {item.label}
                </span>
                {"badge" in item && (
                  <Badge
                    variant="flat"
                    color="success"
                    size="sm"
                    className="ml-auto h-5 px-1.5 text-[10px] group-data-[sidebar-collapsed=true]/application:hidden"
                  >
                    {item.badge}
                  </Badge>
                )}
                {item.id === "projects" && (
                  <span className="ml-auto font-mono text-[11px] text-muted-foreground tabular-nums group-data-[sidebar-collapsed=true]/application:hidden">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

export function MobileNavigation({
  page,
  onSelectPage,
}: {
  page: DashboardPage;
  onSelectPage: (page: DashboardPage) => void;
}) {
  return (
    <nav
      className="hidden gap-1.5 overflow-x-auto px-4 pb-2.5 @max-[860px]:flex"
      aria-label="工作空间导航"
    >
      {navigation.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          data-lumen-action=""
          aria-current={page === id ? "page" : undefined}
          onClick={() => onSelectPage(id)}
          className={cn(linkBase, "px-3 py-1.5", page === id && "bg-accent text-accent-foreground")}
        >
          <Icon className="size-3.5" aria-hidden="true" />
          {label}
        </button>
      ))}
    </nav>
  );
}
