import { useState } from "react";
import { Select } from "@lorelum/lumen-ui/components/select";
import { Table } from "@lorelum/lumen-ui/components/table";

const colors = [
  { value: "default", label: "Default" },
  { value: "primary", label: "Primary" },
  { value: "success", label: "Success" },
  { value: "warning", label: "Warning" },
  { value: "danger", label: "Danger" },
  { value: "#8b5cf6", label: "Custom" },
];

export default function TableColors() {
  const [color, setColor] = useState("primary");
  return (
    <div className="grid w-full gap-4">
      <Select items={colors} value={color} onValueChange={(value) => value && setColor(value)}>
        <Select.Trigger aria-label="表格颜色" className="w-40">
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Group>
            {colors.map((item) => (
              <Select.Item key={item.value} value={item.value}>
                {item.label}
              </Select.Item>
            ))}
          </Select.Group>
        </Select.Content>
      </Select>
      <Table color={color} striped>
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
          <Table.Row>
            <Table.Cell>设计资源</Table.Cell>
            <Table.Cell className="text-end tabular-nums">8</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>运营平台</Table.Cell>
            <Table.Cell className="text-end tabular-nums">16</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    </div>
  );
}
