import { useState } from "react";
import { Select } from "@lorelum/lumen-ui/components/select";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableToolbar,
  useTableSelection,
} from "@lorelum/lumen-ui/components/table";

const projects = [
  { id: "ui", name: "组件库", tasks: 24 },
  { id: "docs", name: "文档站", tasks: 12 },
  { id: "brand", name: "品牌资源", tasks: 8, locked: true },
];

export default function TableSelection() {
  const [mode, setMode] = useState<"single" | "multiple">("multiple");
  const selection = useTableSelection({
    mode,
    keys: projects.map((project) => project.id),
    disabledKeys: projects.filter((project) => project.locked).map((project) => project.id),
  });
  return (
    <div className="grid w-full gap-3">
      <TableToolbar>
        <Select
          value={mode}
          items={[
            { value: "multiple", label: "多选" },
            { value: "single", label: "单选" },
          ]}
          onValueChange={(value) => setMode(value === "single" ? "single" : "multiple")}
        >
          <Select.Trigger className="w-28" aria-label="选择模式">
            <Select.Value />
          </Select.Trigger>
          <Select.Content>
            <Select.Group>
              <Select.Item value="multiple">多选</Select.Item>
              <Select.Item value="single">单选</Select.Item>
            </Select.Group>
          </Select.Content>
        </Select>
        <output aria-live="polite" className="text-sm text-muted-foreground">
          已选择 {selection.selectedKeys.length} 项
        </output>
        <Button
          variant="clear"
          color="default"
          size="sm"
          disabled={selection.selectedKeys.length === 0}
          onClick={selection.clear}
        >
          清空选择
        </Button>
      </TableToolbar>
      <Table aria-label="选择项目">
        <TableHeader>
          <TableRow>
            <TableHead className="w-12" aria-label="选择">
              {mode === "multiple" && (
                <Checkbox
                  aria-label="选择全部项目"
                  checked={selection.allSelected}
                  indeterminate={selection.indeterminate}
                  onCheckedChange={() => selection.toggleAll()}
                />
              )}
            </TableHead>
            <TableHead>项目</TableHead>
            <TableHead className="text-end">任务数</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project) => (
            <TableRow
              key={project.id}
              selected={selection.isSelected(project.id)}
              disabled={selection.isDisabled(project.id)}
            >
              <TableCell>
                <Checkbox
                  aria-label={`选择${project.name}`}
                  checked={selection.isSelected(project.id)}
                  disabled={selection.isDisabled(project.id)}
                  onCheckedChange={() => selection.toggle(project.id)}
                />
              </TableCell>
              <TableCell>{project.name}</TableCell>
              <TableCell className="text-end tabular-nums">{project.tasks}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
