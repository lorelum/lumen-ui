import { useEffect, useState } from "react";
import { initialProjects, initialTasks, members } from "../model/demo-data";
import {
  projectProgress,
  type DashboardPage,
  type DateRange,
  type Project,
  type ProjectDraft,
  type ProjectSort,
  type ProjectStatus,
  type ProjectTab,
} from "../model/project";

function readPage(): DashboardPage {
  const value = window.location.hash.slice(1);
  return value === "projects" || value === "members" || value === "settings" ? value : "overview";
}

export function useDashboard(options?: { syncHash?: boolean }) {
  const syncHash = options?.syncHash ?? true;
  const [page, setPageState] = useState<DashboardPage>(() => (syncHash ? readPage() : "overview"));

  function setPage(next: DashboardPage) {
    setPageState(next);
    if (syncHash && window.location.hash !== `#${next}`) {
      window.history.replaceState(null, "", `#${next}`);
    }
  }
  const [projects, setProjects] = useState(initialProjects);
  const [tasks, setTasks] = useState(initialTasks);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<ProjectTab>("all");
  const [status, setStatus] = useState<ProjectStatus | "all">("all");
  const [sort, setSort] = useState<ProjectSort>("updated");
  const [range, setRange] = useState<DateRange>("month");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [createOpen, setCreateOpen] = useState(false);
  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!syncHash) return;
    const listener = () => setPageState(readPage());
    window.addEventListener("hashchange", listener);
    return () => window.removeEventListener("hashchange", listener);
  }, [syncHash]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  const filteredProjects = projects
    .filter(
      (project) =>
        (tab !== "active" || project.status === "active") &&
        (tab !== "starred" || project.starred) &&
        (status === "all" || project.status === status) &&
        `${project.name} ${project.category} ${members.find((member) => member.id === project.ownerId)?.name}`
          .toLowerCase()
          .includes(query.toLowerCase().trim()),
    )
    .sort((a, b) =>
      sort === "name"
        ? a.name.localeCompare(b.name, "zh-CN")
        : sort === "progress"
          ? projectProgress(b) - projectProgress(a)
          : 0,
    );

  function updateProject(id: string, update: Partial<Project>) {
    setProjects((items) => items.map((item) => (item.id === id ? { ...item, ...update } : item)));
  }
  function createProject(draft: ProjectDraft) {
    const project: Project = {
      ...draft,
      name: draft.name.trim(),
      id: crypto.randomUUID(),
      category: "新项目",
      status: "planned",
      completedTasks: 0,
      totalTasks: 0,
      starred: false,
    };
    setProjects((items) => [project, ...items]);
    setCreateOpen(false);
    setQuery("");
    setStatus("all");
    setTab("all");
    setNotice(`已创建「${project.name}」`);
  }
  function toggleSelected(id: string, checked: boolean) {
    setSelected((ids) => {
      const next = new Set(ids);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }
  function completeSelected() {
    setProjects((items) =>
      items.map((item) =>
        selected.has(item.id)
          ? { ...item, status: "completed", completedTasks: item.totalTasks }
          : item,
      ),
    );
    setNotice(`已将 ${selected.size} 个项目标记为完成`);
    setSelected(new Set());
  }
  function resetFilters() {
    setQuery("");
    setTab("all");
    setStatus("all");
  }
  function resetDemo() {
    setProjects(initialProjects);
    setTasks(initialTasks);
    setSelected(new Set());
    resetFilters();
    setSort("updated");
    setRange("month");
    setDetailsId(null);
    setCreateOpen(false);
    setNotice("示例数据已重置");
  }

  return {
    page,
    setPage,
    projects,
    tasks,
    query,
    setQuery,
    tab,
    setTab,
    status,
    setStatus,
    sort,
    setSort,
    range,
    setRange,
    selected,
    setSelected,
    toggleSelected,
    completeSelected,
    createOpen,
    setCreateOpen,
    createProject,
    details: projects.find((item) => item.id === detailsId) ?? null,
    setDetailsId,
    filteredProjects,
    updateProject,
    resetFilters,
    resetDemo,
    notice,
    toggleTask: (id: string) =>
      setTasks((items) =>
        items.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
      ),
  };
}

export type DashboardModel = ReturnType<typeof useDashboard>;
