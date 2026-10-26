import { Badge } from "@lorelum/lumen-ui/components/badge";
import { Table } from "@lorelum/lumen-ui/components/table";

const projects = [
  { name: "组件库", owner: "林予", tasks: 24, status: "进行中" },
  { name: "文档站", owner: "陈序", tasks: 12, status: "进行中" },
  { name: "品牌资源", owner: "周宁", tasks: 8, status: "已完成" },
];

export default function TableBasic() {
  return (
    <Table>
      <Table.Caption>团队项目，共 {projects.length} 项。</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>项目</Table.Head>
          <Table.Head>负责人</Table.Head>
          <Table.Head>状态</Table.Head>
          <Table.Head className="text-end">任务数</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {projects.map((project) => (
          <Table.Row key={project.name}>
            <Table.Cell className="font-medium">{project.name}</Table.Cell>
            <Table.Cell>{project.owner}</Table.Cell>
            <Table.Cell>
              <Badge color={project.status === "已完成" ? "success" : "default"}>
                {project.status}
              </Badge>
            </Table.Cell>
            <Table.Cell className="text-end tabular-nums">{project.tasks}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.Cell colSpan={3}>合计</Table.Cell>
          <Table.Cell className="text-end tabular-nums">
            {projects.reduce((sum, project) => sum + project.tasks, 0)}
          </Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table>
  );
}
