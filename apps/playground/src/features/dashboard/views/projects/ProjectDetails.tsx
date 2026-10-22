import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@lorelum/lumen-ui/components/dialog";
import { Progress } from "@lorelum/lumen-ui/components/progress";
import type { DashboardModel } from "../../view-models/use-dashboard";
import { members } from "../../model/demo-data";
import { projectProgress } from "../../model/project";
import { ProjectStatusBadge } from "../components/ProjectStatusBadge";
export function ProjectDetails({
  model: m,
  overlay,
}: {
  model: DashboardModel;
  overlay: HTMLElement | null;
}) {
  const p = m.details;
  return (
    <Dialog
      open={!!p}
      onOpenChange={(open) => {
        if (!open) m.setDetailsId(null);
      }}
    >
      <DialogContent portalContainer={overlay}>
        {p && (
          <>
            <DialogHeader>
              <DialogTitle>{p.name}</DialogTitle>
              <DialogDescription>{p.category} · 项目详情</DialogDescription>
            </DialogHeader>
            <dl className="grid grid-cols-2 gap-5 text-sm">
              <div>
                <dt className="mb-2 text-muted-foreground">负责人</dt>
                <dd>{members.find((o) => o.id === p.ownerId)?.name}</dd>
              </div>
              <div>
                <dt className="mb-2 text-muted-foreground">状态</dt>
                <dd>
                  <ProjectStatusBadge status={p.status} />
                </dd>
              </div>
              <div>
                <dt className="mb-2 text-muted-foreground">截止日期</dt>
                <dd>{p.dueDate}</dd>
              </div>
              <div>
                <dt className="mb-2 text-muted-foreground">已完成任务</dt>
                <dd>
                  {p.completedTasks} / {p.totalTasks}
                </dd>
              </div>
            </dl>
            <Progress value={projectProgress(p)} aria-label="项目完成进度" />
            <DialogFooter>
              <Button variant="glass" color="default" onClick={() => m.setDetailsId(null)}>
                关闭
              </Button>
              <Button
                disabled={p.status === "completed"}
                onClick={() =>
                  m.updateProject(p.id, { status: "completed", completedTasks: p.totalTasks })
                }
              >
                {p.status === "completed" ? "已完成" : "标记完成"}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
