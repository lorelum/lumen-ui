import type { ReactNode } from "react";
import { ArrowUpRight, LayoutGrid, Sparkles } from "lucide-react";
import { AppShell } from "@lorelum/lumen-ui/pro/app-shell";
import { Avatar } from "@lorelum/lumen-ui/components/avatar";
import { Badge } from "@lorelum/lumen-ui/components/badge";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Separator } from "@lorelum/lumen-ui/components/separator";
import { workspace } from "../model/workspace";

export function AgentDemo({
  appearanceControl,
  dashboardHref,
}: {
  appearanceControl: ReactNode;
  dashboardHref: string;
}) {
  return (
    <AppShell>
      <AppShell.Navigation className="w-[232px] border-r border-border bg-sidebar max-[900px]:hidden">
        <div className="flex h-full flex-col px-6 py-7">
          <div className="flex items-center gap-3">
            <Sparkles className="size-5" aria-hidden="true" />
            <span className="text-lg font-semibold tracking-tight">Lumen Studio</span>
          </div>
          <div className="mt-10 mb-6">
            <p className="text-sm font-medium">{workspace.name}</p>
            <p className="mt-1 text-xs text-muted-foreground">团队工作空间</p>
          </div>
          <Separator />
          <nav className="mt-6 flex flex-col gap-2" aria-label="示例导航">
            <span
              className="flex items-center gap-3 rounded-control bg-accent px-3 py-3 text-sm text-accent-foreground"
              aria-current="page"
            >
              <Sparkles className="size-4" aria-hidden="true" />
              Agent 工作台
            </span>
            <a
              href={dashboardHref}
              target="_blank"
              rel="noreferrer"
              data-lumen-action=""
              className="flex items-center gap-3 rounded-control px-3 py-3 text-sm hover:bg-muted"
            >
              <LayoutGrid className="size-4" aria-hidden="true" />
              Dashboard
              <ArrowUpRight className="ml-auto size-3.5" aria-hidden="true" />
            </a>
          </nav>
          <p className="mt-auto pt-8 text-xs leading-relaxed text-muted-foreground">
            本地演示 · 示例资料
          </p>
        </div>
      </AppShell.Navigation>
      <AppShell.Header className="flex h-[72px] items-center justify-between gap-4 border-b border-border px-8 max-[900px]:px-6">
        <span className="text-sm font-medium">工作台</span>
        <div className="flex items-center gap-3">
          <Badge variant="flat">交互演示</Badge>
          {appearanceControl}
        </div>
      </AppShell.Header>
      <AppShell.Main>
        <div className="mx-auto flex min-h-full w-full max-w-[960px] flex-col justify-center gap-10 px-10 py-12 max-[900px]:px-6">
          <div>
            <Avatar className="mb-6">
              <Avatar.Fallback>N</Avatar.Fallback>
            </Avatar>
            <p className="mb-3 text-xs text-muted-foreground">{workspace.name} 工作空间</p>
            <h1 className="text-[clamp(28px,3.2vw,40px)] leading-tight tracking-[-0.045em]">
              今天想推进什么？
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {workspace.description}
            </p>
          </div>
          <Card>
            <Card.Header>
              <Card.Title>{workspace.brief.title}</Card.Title>
              <Card.Description>{workspace.brief.summary}</Card.Description>
            </Card.Header>
            <Card.Content>
              <div className="grid gap-6 min-[1100px]:grid-cols-3">
                {workspace.brief.notes.map((note, index) => (
                  <div key={note.title}>
                    <span className="text-xs tabular-nums text-muted-foreground">0{index + 1}</span>
                    <h2 className="mt-3 text-sm font-medium">{note.title}</h2>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                      {note.text}
                    </p>
                  </div>
                ))}
              </div>
            </Card.Content>
          </Card>
          <a
            href={dashboardHref}
            target="_blank"
            rel="noreferrer"
            data-lumen-action=""
            className="flex w-fit items-center gap-2 text-sm hover:underline"
          >
            探索 Dashboard 示例
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </AppShell.Main>
    </AppShell>
  );
}
