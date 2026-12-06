import { ArrowDownWideNarrow, MoreHorizontal, Search, Star } from "lucide-react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Card } from "@lorelum/lumen-ui/components/card";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Progress } from "@lorelum/lumen-ui/components/progress";
import { Table } from "@lorelum/lumen-ui/components/table";
import { Tabs } from "@lorelum/lumen-ui/components/tabs";
import { Select } from "@lorelum/lumen-ui/components/select";
import { Dropdown } from "@lorelum/lumen-ui/components/dropdown";
import { Empty } from "@lorelum/lumen-ui/components/empty";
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
      <Card.Header>
        <Card.Title>项目进展</Card.Title>
        <Card.Description>{m.projects.length} 个项目，按团队分工持续推进</Card.Description>
      </Card.Header>
      <Card.Content className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4 max-[600px]:items-stretch">
          <Tabs
            value={m.tab}
            onValueChange={(v) => {
              if (v === "all" || v === "active" || v === "starred") m.setTab(v);
            }}
          >
            <Tabs.List aria-label="项目范围">
              <Tabs.Trigger value="all">全部项目</Tabs.Trigger>
              <Tabs.Trigger value="active">进行中</Tabs.Trigger>
              <Tabs.Trigger value="starred">已收藏</Tabs.Trigger>
            </Tabs.List>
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
              <Select.Trigger aria-label="项目状态" className="w-32">
                <Select.Value />
              </Select.Trigger>
              <Select.Content portalContainer={overlay} alignItemWithTrigger={false}>
                <Select.Group>
                  {statuses.map((s) => (
                    <Select.Item key={s.value} value={s.value}>
                      {s.label}
                    </Select.Item>
                  ))}
                </Select.Group>
              </Select.Content>
            </Select>
            <Dropdown>
              <Dropdown.Trigger
                render={
                  <Button variant="glass" color="default" size="icon" aria-label="项目排序" />
                }
              >
                <ArrowDownWideNarrow />
              </Dropdown.Trigger>
              <Dropdown.Content portalContainer={overlay} align="end">
                <Dropdown.Group>
                  {(
                    [
                      { id: "updated", label: "默认顺序" },
                      { id: "name", label: "按名称排序" },
                      { id: "progress", label: "按完成进度排序" },
                    ] as const
                  ).map((s) => (
                    <Dropdown.Item key={s.id} onClick={() => m.setSort(s.id)}>
                      {s.label}
                      {m.sort === s.id && " ✓"}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Group>
              </Dropdown.Content>
            </Dropdown>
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
          <Table material="flat">
            <Table.Header>
              <Table.Row>
                <Table.Head className="w-10">
                  <Checkbox
                    variant="flat"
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
                </Table.Head>
                <Table.Head>项目名称</Table.Head>
                <Table.Head>状态</Table.Head>
                <Table.Head>负责人</Table.Head>
                <Table.Head className="min-w-36">进度</Table.Head>
                <Table.Head>截止日期</Table.Head>
                <Table.Head>
                  <span className="sr-only">操作</span>
                </Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {m.filteredProjects.map((p) => {
                const owner = members.find((x) => x.id === p.ownerId)!;
                return (
                  <Table.Row key={p.id} data-state={m.selected.has(p.id) ? "selected" : undefined}>
                    <Table.Cell>
                      <Checkbox
                        variant="flat"
                        aria-label={`选择${p.name}`}
                        checked={m.selected.has(p.id)}
                        onCheckedChange={(checked) => m.toggleSelected(p.id, checked)}
                      />
                    </Table.Cell>
                    <Table.Cell>
                      <button
                        className="cursor-pointer text-left font-medium hover:underline hover:underline-offset-4"
                        onClick={() => m.setDetailsId(p.id)}
                      >
                        {p.name}
                      </button>
                      <p className="mt-1 text-xs text-muted-foreground">{p.category}</p>
                    </Table.Cell>
                    <Table.Cell>
                      <ProjectStatusBadge status={p.status} />
                    </Table.Cell>
                    <Table.Cell>
                      <span className="flex items-center gap-2">
                        <MemberAvatar member={owner} size="sm" />
                        {owner.name}
                      </span>
                    </Table.Cell>
                    <Table.Cell>
                      <div className="flex items-center gap-3">
                        <Progress
                          size="sm"
                          value={projectProgress(p)}
                          aria-label={`${p.name}完成进度`}
                          className="w-20"
                        />
                        <span className="text-xs tabular-nums text-muted-foreground">
                          {projectProgress(p)}%
                        </span>
                      </div>
                    </Table.Cell>
                    <Table.Cell className="text-muted-foreground">
                      {p.dueDate.slice(5).replace("-", "/")}
                    </Table.Cell>
                    <Table.Cell>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="flat"
                          color="default"
                          size="icon-sm"
                          aria-label={`${p.starred ? "取消收藏" : "收藏"}${p.name}`}
                          aria-pressed={p.starred}
                          onClick={() => m.updateProject(p.id, { starred: !p.starred })}
                        >
                          <Star fill={p.starred ? "currentColor" : "none"} />
                        </Button>
                        <Dropdown>
                          <Dropdown.Trigger
                            render={
                              <Button
                                variant="flat"
                                color="default"
                                size="icon-sm"
                                aria-label={`${p.name}的操作`}
                              />
                            }
                          >
                            <MoreHorizontal />
                          </Dropdown.Trigger>
                          <Dropdown.Content portalContainer={overlay} align="end">
                            <Dropdown.Group>
                              <Dropdown.Item onClick={() => m.setDetailsId(p.id)}>
                                查看详情
                              </Dropdown.Item>
                              <Dropdown.Item
                                disabled={p.status === "completed"}
                                onClick={() =>
                                  m.updateProject(p.id, {
                                    status: "completed",
                                    completedTasks: p.totalTasks,
                                  })
                                }
                              >
                                标记完成
                              </Dropdown.Item>
                            </Dropdown.Group>
                          </Dropdown.Content>
                        </Dropdown>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                );
              })}
            </Table.Body>
          </Table>
        ) : (
          <Empty>
            <Empty.Header>
              <Search />
              <Empty.Title>没有找到项目</Empty.Title>
              <Empty.Description>试试其他关键词，或清除筛选条件。</Empty.Description>
            </Empty.Header>
            <Empty.Content>
              <Button variant="glass" color="default" onClick={m.resetFilters}>
                清除筛选
              </Button>
            </Empty.Content>
          </Empty>
        )}
        <p className="text-xs text-muted-foreground">显示 {m.filteredProjects.length} 个项目</p>
      </Card.Content>
    </Card>
  );
}
