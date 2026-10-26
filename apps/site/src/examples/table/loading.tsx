import { useEffect, useRef, useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Table } from "@lorelum/lumen-ui/components/table";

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
      <Table.Toolbar className="flex flex-wrap items-center gap-2">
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
      </Table.Toolbar>
      <Table loading={loading} loadingLabel={loadingLabel} aria-label="项目加载状态">
        <Table.Header>
          <Table.Row>
            <Table.Head>项目</Table.Head>
            <Table.Head>负责人</Table.Head>
            <Table.Head className="text-end">任务数</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {loading && projects.length === 0 ? (
            <Table.Loading columns={3} rows={3} label={loadingLabel} />
          ) : (
            projects.map((project) => (
              <Table.Row key={project.name}>
                <Table.Cell>{project.name}</Table.Cell>
                <Table.Cell>{project.owner}</Table.Cell>
                <Table.Cell className="text-end tabular-nums">{project.tasks}</Table.Cell>
              </Table.Row>
            ))
          )}
          {!loading && failed && (
            <Table.State colSpan={3}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span>
                  {projects.length > 0 ? "刷新失败，已有数据仍保留。" : "加载失败，请重试。"}
                </span>
                <Button variant="glass" color="default" size="sm" onClick={() => run("refresh")}>
                  重试
                </Button>
              </div>
            </Table.State>
          )}
          {!loading && !failed && projects.length === 0 && (
            <Table.State colSpan={3}>暂无项目。点击“首次加载”获取数据。</Table.State>
          )}
        </Table.Body>
      </Table>
    </div>
  );
}
