export type ProjectStatus = "active" | "review" | "planned" | "completed";
export type DashboardPage = "overview" | "projects" | "members" | "settings";
export type ProjectTab = "all" | "active" | "starred";
export type DateRange = "month" | "week";
export type ProjectSort = "updated" | "name" | "progress";

export interface Project {
  id: string;
  name: string;
  category: string;
  ownerId: string;
  status: ProjectStatus;
  completedTasks: number;
  totalTasks: number;
  dueDate: string;
  starred: boolean;
}

export interface Member {
  id: string;
  name: string;
  initials: string;
  role: string;
  online: boolean;
}

export interface Task {
  id: string;
  title: string;
  context: string;
  done: boolean;
}

export interface ProjectDraft {
  name: string;
  ownerId: string;
  dueDate: string;
}

export const statusLabels: Record<ProjectStatus, string> = {
  active: "进行中",
  review: "待评审",
  planned: "未开始",
  completed: "已完成",
};

export function projectProgress(project: Project) {
  return project.totalTasks === 0
    ? 0
    : Math.round((project.completedTasks / project.totalTasks) * 100);
}
