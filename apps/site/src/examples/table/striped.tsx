import { Table } from "@lorelum/lumen-ui/components/table";

export default function TableStriped() {
  return (
    <Table striped aria-label="斑马纹项目表">
      <Table.Header>
        <Table.Row>
          <Table.Head>项目</Table.Head>
          <Table.Head>负责人</Table.Head>
          <Table.Head className="text-end">任务数</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {["组件库", "文档站", "品牌资源", "管理面板"].map((name, index) => (
          <Table.Row key={name}>
            <Table.Cell>{name}</Table.Cell>
            <Table.Cell>{["林予", "陈序", "周宁", "林予"][index]}</Table.Cell>
            <Table.Cell className="text-end tabular-nums">{[24, 12, 8, 16][index]}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}
