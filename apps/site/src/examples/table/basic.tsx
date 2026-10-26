import { Badge } from "@lorelum/lumen-ui/components/badge";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableCaption,
  TableFooter,
} from "@lorelum/lumen-ui/components/table";

const projects = [
  { name: "组件库", owner: "林予", tasks: 24, status: "进行中" },
  { name: "文档站", owner: "陈序", tasks: 12, status: "进行中" },
  { name: "品牌资源", owner: "周宁", tasks: 8, status: "已完成" },
];

export default function TableBasic() {
  return (
    <Table>
      <TableCaption>团队项目，共 {projects.length} 项。</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>项目</TableHead>
          <TableHead>负责人</TableHead>
          <TableHead>状态</TableHead>
          <TableHead className="text-end">任务数</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projects.map((project) => (
          <TableRow key={project.name}>
            <TableCell className="font-medium">{project.name}</TableCell>
            <TableCell>{project.owner}</TableCell>
            <TableCell>
              <Badge color={project.status === "已完成" ? "success" : "default"}>
                {project.status}
              </Badge>
            </TableCell>
            <TableCell className="text-end tabular-nums">{project.tasks}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>合计</TableCell>
          <TableCell className="text-end tabular-nums">
            {projects.reduce((sum, project) => sum + project.tasks, 0)}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
