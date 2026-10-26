import { Table } from "@lorelum/lumen-ui/components/table";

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
      <Table.Header>
        <Table.Row>
          <Table.Head sticky="start" style={{ width: 180 }}>
            项目
          </Table.Head>
          <Table.Head>负责人</Table.Head>
          <Table.Head>团队</Table.Head>
          <Table.Head>状态</Table.Head>
          <Table.Head className="text-end">任务数</Table.Head>
          <Table.Head sticky="end" style={{ width: 180 }}>
            更新时间
          </Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {projects.map((project, index) => (
          <Table.Row key={`${project.name}-${index}`}>
            <Table.Cell sticky="start" className="font-medium">
              {project.name}
            </Table.Cell>
            <Table.Cell>{project.owner}</Table.Cell>
            <Table.Cell>{project.team}</Table.Cell>
            <Table.Cell>{project.status}</Table.Cell>
            <Table.Cell className="text-end tabular-nums">{project.tasks}</Table.Cell>
            <Table.Cell sticky="end" className="tabular-nums">
              {project.updated}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}
