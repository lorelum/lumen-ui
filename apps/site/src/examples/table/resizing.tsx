import { useState } from "react";
import { Table, type TableColumn } from "@lorelum/lumen-ui/components/table";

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
      <Table.Header>
        <Table.Row>
          <Table.Head column="number">编号</Table.Head>
          <Table.Head column="project">项目</Table.Head>
          <Table.Head column="owner">负责人</Table.Head>
          <Table.Head column="team">团队</Table.Head>
          <Table.Head column="status">状态</Table.Head>
          <Table.Head column="updated">更新时间</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {projects.map((project) => (
          <Table.Row key={project.number}>
            <Table.Cell column="number" className="tabular-nums">
              {project.number}
            </Table.Cell>
            <Table.Cell column="project" className="font-medium">
              {project.project}
            </Table.Cell>
            <Table.Cell column="owner">{project.owner}</Table.Cell>
            <Table.Cell column="team">{project.team}</Table.Cell>
            <Table.Cell column="status">{project.status}</Table.Cell>
            <Table.Cell column="updated" className="tabular-nums">
              {project.updated}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}
