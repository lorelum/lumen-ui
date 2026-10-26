import { useState } from "react";
import { Select } from "@lorelum/lumen-ui/components/select";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@lorelum/lumen-ui/components/table";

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
        <TableHeader>
          <TableRow>
            <TableHead>项目</TableHead>
            <TableHead className="text-end">任务数</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>组件库</TableCell>
            <TableCell className="text-end tabular-nums">24</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>文档站</TableCell>
            <TableCell className="text-end tabular-nums">12</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>设计资源</TableCell>
            <TableCell className="text-end tabular-nums">8</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>运营平台</TableCell>
            <TableCell className="text-end tabular-nums">16</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
