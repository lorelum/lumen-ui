import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@lorelum/lumen-ui/components/table";

const projects = Array.from({ length: 14 }, (_, index) => ({
  name: ["组件库", "文档站", "品牌资源", "管理面板"][index % 4],
  owner: ["林予", "陈序", "周宁"][index % 3],
  team: ["产品与设计", "平台工程", "文档体验"][index % 3],
  status: index % 4 === 0 ? "已完成" : "进行中",
  tasks: 8 + index,
  updated: `2026-10-${String(25 - (index % 20)).padStart(2, "0")}`,
}));

export default function TableScroll() {
  return (
    <Table
      stickyHeader
      className="min-w-5xl table-fixed"
      containerProps={{
        className: "max-h-64",
        tabIndex: 0,
        role: "region",
        "aria-label": "可滚动的项目明细",
      }}
    >
      <TableHeader>
        <TableRow>
          <TableHead sticky="start" style={{ width: 180 }}>
            项目
          </TableHead>
          <TableHead>负责人</TableHead>
          <TableHead>团队</TableHead>
          <TableHead>状态</TableHead>
          <TableHead className="text-end">任务数</TableHead>
          <TableHead sticky="end" style={{ width: 180 }}>
            更新时间
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projects.map((project, index) => (
          <TableRow key={`${project.name}-${index}`}>
            <TableCell sticky="start" className="font-medium">
              {project.name}
            </TableCell>
            <TableCell>{project.owner}</TableCell>
            <TableCell>{project.team}</TableCell>
            <TableCell>{project.status}</TableCell>
            <TableCell className="text-end tabular-nums">{project.tasks}</TableCell>
            <TableCell sticky="end" className="tabular-nums">
              {project.updated}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
