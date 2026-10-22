import { ArrowDownWideNarrow, MoreHorizontal, Search, Star } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@lorelum/lumen-ui/components/card";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Progress } from "@lorelum/lumen-ui/components/progress";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@lorelum/lumen-ui/components/table";
import { Tabs, TabsList, TabsTrigger } from "@lorelum/lumen-ui/components/tabs";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@lorelum/lumen-ui/components/select";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
} from "@lorelum/lumen-ui/components/dropdown-menu";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@lorelum/lumen-ui/components/empty";
import { members } from "../../model/demo-data";
import { projectProgress, statusLabels } from "../../model/project";
import type { DashboardModel } from "../../view-models/use-dashboard";
import { MemberAvatar } from "../components/MemberAvatar";
import { ProjectStatusBadge } from "../components/ProjectStatusBadge";
const statuses = [
  { value: "all", label: "全部状态" },
  ...Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
];

export function ProjectTable({
  model: m,
  overlay,
}: {
  model: DashboardModel;
  overlay: HTMLElement | null;
}) {
  const allSelected =
    m.filteredProjects.length > 0 && m.filteredProjects.every((p) => m.selected.has(p.id));
  return (
    <Card variant="plain" className="min-w-0">
      <CardHeader>
        <CardTitle>项目进展</CardTitle>
        <CardDescription>{m.projects.length} 个项目，按团队分工持续推进</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4 max-[600px]:items-stretch">
          <Tabs
            value={m.tab}
            onValueChange={(v) => {
              if (v === "all" || v === "active" || v === "starred") m.setTab(v);
            }}
          >
            <TabsList aria-label="项目范围">
              <TabsTrigger value="all">全部项目</TabsTrigger>
              <TabsTrigger value="active">进行中</TabsTrigger>
              <TabsTrigger value="starred">已收藏</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              aria-label="搜索项目"
              placeholder="搜索项目或负责人…"
              value={m.query}
              onChange={(e) => m.setQuery(e.target.value)}
              className="w-48"
            />
            <Select
              items={statuses}
              value={m.status}
              onValueChange={(v) => {
                if (
                  v === "all" ||
                  v === "active" ||
                  v === "review" ||
                  v === "planned" ||
                  v === "completed"
                )
                  m.setStatus(v);
              }}
            >
              <SelectTrigger aria-label="项目状态" className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent portalContainer={overlay} alignItemWithTrigger={false}>
                <SelectGroup>
                  {statuses.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="glass" color="default" size="icon" aria-label="项目排序" />
                }
              >
                <ArrowDownWideNarrow />
              </DropdownMenuTrigger>
              <DropdownMenuContent portalContainer={overlay} align="end">
                <DropdownMenuGroup>
                  {(
                    [
                      { id: "updated", label: "默认顺序" },
                      { id: "name", label: "按名称排序" },
                      { id: "progress", label: "按完成进度排序" },
                    ] as const
                  ).map((s) => (
                    <DropdownMenuItem key={s.id} onClick={() => m.setSort(s.id)}>
                      {s.label}
                      {m.sort === s.id && " ✓"}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        {m.selected.size > 0 && (
          <div className="flex items-center gap-3 text-sm">
            <span>已选择 {m.selected.size} 个项目</span>
            <Button size="sm" onClick={m.completeSelected}>
              标记完成
            </Button>
            <Button
              size="sm"
              variant="clear"
              color="default"
              onClick={() => m.setSelected(new Set())}
            >
              取消选择
            </Button>
          </div>
        )}
        {m.filteredProjects.length ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox
                    aria-label="选择本页项目"
                    checked={allSelected}
                    indeterminate={
                      !allSelected && m.filteredProjects.some((p) => m.selected.has(p.id))
                    }
                    onCheckedChange={(checked) =>
                      m.setSelected((ids) => {
                        const next = new Set(ids);
                        m.filteredProjects.forEach((p) =>
                          checked ? next.add(p.id) : next.delete(p.id),
                        );
                        return next;
                      })
                    }
                  />
                </TableHead>
                <TableHead>项目名称</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>负责人</TableHead>
                <TableHead className="min-w-36">进度</TableHead>
                <TableHead>截止日期</TableHead>
                <TableHead>
                  <span className="sr-only">操作</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {m.filteredProjects.map((p) => {
                const owner = members.find((x) => x.id === p.ownerId)!;
                return (
                  <TableRow key={p.id} data-state={m.selected.has(p.id) ? "selected" : undefined}>
                    <TableCell>
                      <Checkbox
                        aria-label={`选择${p.name}`}
                        checked={m.selected.has(p.id)}
                        onCheckedChange={(checked) => m.toggleSelected(p.id, checked)}
                      />
                    </TableCell>
                    <TableCell>
                      <button
                        className="cursor-pointer text-left font-medium hover:underline hover:underline-offset-4"
                        onClick={() => m.setDetailsId(p.id)}
                      >
                        {p.name}
                      </button>
                      <p className="mt-1 text-xs text-muted-foreground">{p.category}</p>
                    </TableCell>
                    <TableCell>
                      <ProjectStatusBadge status={p.status} />
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-2">
                        <MemberAvatar member={owner} size="sm" />
                        {owner.name}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Progress
                          value={projectProgress(p)}
                          aria-label={`${p.name}完成进度`}
                          className="w-20"
                        />
                        <span className="text-xs tabular-nums text-muted-foreground">
                          {projectProgress(p)}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {p.dueDate.slice(5).replace("-", "/")}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="clear"
                          color="default"
                          size="icon-sm"
                          aria-label={`${p.starred ? "取消收藏" : "收藏"}${p.name}`}
                          aria-pressed={p.starred}
                          onClick={() => m.updateProject(p.id, { starred: !p.starred })}
                        >
                          <Star fill={p.starred ? "currentColor" : "none"} />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="clear"
                                color="default"
                                size="icon-sm"
                                aria-label={`${p.name}的操作`}
                              />
                            }
                          >
                            <MoreHorizontal />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent portalContainer={overlay} align="end">
                            <DropdownMenuGroup>
                              <DropdownMenuItem onClick={() => m.setDetailsId(p.id)}>
                                查看详情
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                disabled={p.status === "completed"}
                                onClick={() =>
                                  m.updateProject(p.id, {
                                    status: "completed",
                                    completedTasks: p.totalTasks,
                                  })
                                }
                              >
                                标记完成
                              </DropdownMenuItem>
                            </DropdownMenuGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        ) : (
          <Empty>
            <EmptyHeader>
              <Search />
              <EmptyTitle>没有找到项目</EmptyTitle>
              <EmptyDescription>试试其他关键词，或清除筛选条件。</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="glass" color="default" onClick={m.resetFilters}>
                清除筛选
              </Button>
            </EmptyContent>
          </Empty>
        )}
        <p className="text-xs text-muted-foreground">显示 {m.filteredProjects.length} 个项目</p>
      </CardContent>
    </Card>
  );
}
