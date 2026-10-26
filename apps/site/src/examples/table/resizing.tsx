import { useState } from "react";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  type TableColumn,
} from "@lorelum/lumen-ui/components/table";

const columns = [
  { id: "number", width: 96, minWidth: 80, maxWidth: 160, sticky: "start", resizable: true },
  { id: "project", width: 180, minWidth: 120, maxWidth: 280, sticky: "start", resizable: true },
  { id: "owner", width: 220, minWidth: 120, maxWidth: 300, resizable: true },
  { id: "team", width: 240, minWidth: 140, maxWidth: 320, resizable: true },
  { id: "status", width: 180, minWidth: 120, maxWidth: 240, resizable: true },
  { id: "updated", width: 144, minWidth: 120, maxWidth: 240, sticky: "end", resizable: true },
] satisfies TableColumn[];

const projects = Array.from({ length: 12 }, (_, index) => ({
  number: String(index + 1).padStart(2, "0"),
  project: ["组件库", "文档站", "品牌资源", "管理面板"][index % 4],
  owner: ["林予", "陈序", "周宁"][index % 3],
  team: ["产品与设计", "平台工程", "文档体验"][index % 3],
  status: index % 4 === 0 ? "已完成" : "进行中",
  updated: `2026-10-${String(25 - (index % 20)).padStart(2, "0")}`,
}));

export default function TableResizing() {
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});
  return (
    <Table
      aria-label="可调整列宽的项目表"
      columns={columns}
      columnWidths={columnWidths}
      onColumnWidthsChange={setColumnWidths}
      stickyHeader
      striped
      containerProps={{
        className: "max-h-64",
        tabIndex: 0,
        role: "region",
        "aria-label": "可滚动并可调整列宽的项目表",
      }}
    >
      <TableHeader>
        <TableRow>
          <TableHead column="number">编号</TableHead>
          <TableHead column="project">项目</TableHead>
          <TableHead column="owner">负责人</TableHead>
          <TableHead column="team">团队</TableHead>
          <TableHead column="status">状态</TableHead>
          <TableHead column="updated">更新时间</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projects.map((project) => (
          <TableRow key={project.number}>
            <TableCell column="number" className="tabular-nums">
              {project.number}
            </TableCell>
            <TableCell column="project" className="font-medium">
              {project.project}
            </TableCell>
            <TableCell column="owner">{project.owner}</TableCell>
            <TableCell column="team">{project.team}</TableCell>
            <TableCell column="status">{project.status}</TableCell>
            <TableCell column="updated" className="tabular-nums">
              {project.updated}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
