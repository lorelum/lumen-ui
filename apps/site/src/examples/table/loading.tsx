import { useEffect, useRef, useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableLoading,
  TableState,
  TableToolbar,
} from "@lorelum/lumen-ui/components/table";

type Project = { name: string; owner: string; tasks: number };
type Operation = "first-load" | "refresh" | "failure" | "empty";

const initialProjects: Project[] = [
  { name: "组件库", owner: "林予", tasks: 24 },
  { name: "文档站", owner: "陈序", tasks: 12 },
  { name: "品牌资源", owner: "周宁", tasks: 8 },
];

export default function TableLoadingStates() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );

  const run = (operation: Operation) => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
    setFailed(false);

    if (operation === "empty") {
      setProjects([]);
      setLoading(false);
      return;
    }

    if (operation === "first-load") setProjects([]);
    setLoading(true);
    timer.current = setTimeout(() => {
      timer.current = null;
      setLoading(false);
      if (operation === "failure") {
        setFailed(true);
        return;
      }
      setProjects(
        operation === "refresh"
          ? initialProjects.map((project) => ({ ...project, tasks: project.tasks + 1 }))
          : initialProjects,
      );
    }, 700);
  };

  const loadingLabel = projects.length > 0 ? "正在刷新项目" : "正在加载项目";
  return (
    <div className="grid w-full gap-3">
      <TableToolbar className="flex flex-wrap items-center gap-2">
        <Button variant="clear" color="default" size="sm" onClick={() => run("first-load")}>
          首次加载
        </Button>
        <Button variant="clear" color="default" size="sm" onClick={() => run("refresh")}>
          刷新
        </Button>
        <Button variant="clear" color="default" size="sm" onClick={() => run("failure")}>
          模拟刷新失败
        </Button>
        <Button variant="clear" color="default" size="sm" onClick={() => run("empty")}>
          清空数据
        </Button>
      </TableToolbar>
      <Table loading={loading} loadingLabel={loadingLabel} aria-label="项目加载状态">
        <TableHeader>
          <TableRow>
            <TableHead>项目</TableHead>
            <TableHead>负责人</TableHead>
            <TableHead className="text-end">任务数</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading && projects.length === 0 ? (
            <TableLoading columns={3} rows={3} label={loadingLabel} />
          ) : (
            projects.map((project) => (
              <TableRow key={project.name}>
                <TableCell>{project.name}</TableCell>
                <TableCell>{project.owner}</TableCell>
                <TableCell className="text-end tabular-nums">{project.tasks}</TableCell>
              </TableRow>
            ))
          )}
          {!loading && failed && (
            <TableState colSpan={3}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span>
                  {projects.length > 0 ? "刷新失败，已有数据仍保留。" : "加载失败，请重试。"}
                </span>
                <Button variant="glass" color="default" size="sm" onClick={() => run("refresh")}>
                  重试
                </Button>
              </div>
            </TableState>
          )}
          {!loading && !failed && projects.length === 0 && (
            <TableState colSpan={3}>暂无项目。点击“首次加载”获取数据。</TableState>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
