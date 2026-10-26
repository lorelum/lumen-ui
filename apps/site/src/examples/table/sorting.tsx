import { useState } from "react";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@lorelum/lumen-ui/components/table";

const projects = [
  { name: "组件库", tasks: 24 },
  { name: "文档站", tasks: 12 },
  { name: "品牌资源", tasks: 8 },
];

export default function TableSorting() {
  const [sortDirection, setSortDirection] = useState<"ascending" | "descending" | "none">("none");
  const sorted =
    sortDirection === "none"
      ? projects
      : [...projects].sort((a, b) =>
          sortDirection === "ascending" ? a.tasks - b.tasks : b.tasks - a.tasks,
        );
  return (
    <Table aria-label="按任务数排序的项目表">
      <TableHeader>
        <TableRow>
          <TableHead>项目</TableHead>
          <TableHead
            className="text-end"
            sortDirection={sortDirection}
            onSortChange={setSortDirection}
          >
            任务数
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sorted.map((project) => (
          <TableRow key={project.name}>
            <TableCell>{project.name}</TableCell>
            <TableCell className="text-end tabular-nums">{project.tasks}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
