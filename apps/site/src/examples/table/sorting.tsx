import { useState } from "react";
import { Table } from "@lorelum/lumen-ui/components/table";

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
      <Table.Header>
        <Table.Row>
          <Table.Head>项目</Table.Head>
          <Table.Head
            className="text-end"
            sortDirection={sortDirection}
            onSortChange={setSortDirection}
          >
            任务数
          </Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {sorted.map((project) => (
          <Table.Row key={project.name}>
            <Table.Cell>{project.name}</Table.Cell>
            <Table.Cell className="text-end tabular-nums">{project.tasks}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}
