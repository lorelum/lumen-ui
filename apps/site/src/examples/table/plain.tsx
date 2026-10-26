import { Card } from "@lorelum/lumen-ui/components/card";
import { Table } from "@lorelum/lumen-ui/components/table";

export default function TablePlain() {
  return (
    <Card className="w-full">
      <Card.Header>
        <Card.Title>项目概览</Card.Title>
      </Card.Header>
      <Card.Content>
        <Table variant="plain" aria-label="卡片内的项目表">
          <Table.Header>
            <Table.Row>
              <Table.Head>项目</Table.Head>
              <Table.Head className="text-end">任务数</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.Cell>组件库</Table.Cell>
              <Table.Cell className="text-end tabular-nums">24</Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.Cell>文档站</Table.Cell>
              <Table.Cell className="text-end tabular-nums">12</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table>
      </Card.Content>
    </Card>
  );
}
