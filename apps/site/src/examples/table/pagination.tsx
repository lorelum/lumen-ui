import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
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
import { Pagination } from "@lorelum/lumen-ui/components/pagination";

const pageSize = 4;
const projects = [
  { id: "ui", name: "组件库", owner: "林予", tasks: 24 },
  { id: "docs", name: "文档站", owner: "陈序", tasks: 12 },
  { id: "brand", name: "品牌资源", owner: "周宁", tasks: 8 },
  { id: "console", name: "管理面板", owner: "林予", tasks: 16 },
  { id: "search", name: "搜索服务", owner: "陈序", tasks: 18 },
  { id: "registry", name: "组件注册表", owner: "周宁", tasks: 11 },
  { id: "api", name: "开放 API", owner: "林予", tasks: 22 },
  { id: "guide", name: "开发指南", owner: "陈序", tasks: 9 },
];

export default function TablePaginationExample() {
  const [page, setPage] = useState(1);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const pageCount = Math.ceil(projects.length / pageSize);
  const pageProjects = projects.slice((page - 1) * pageSize, page * pageSize);
  const selection = useTableSelection({
    keys: pageProjects.map((project) => project.id),
    mode: "multiple",
    selectedKeys,
    onSelectionChange: setSelectedKeys,
  });

  return (
    <div className="grid w-full gap-3">
      <TableToolbar className="flex items-center justify-between gap-3">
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
      <Table aria-label="可跨页选择的项目表格">
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">
              <Checkbox
                aria-label="选择当前页项目"
                checked={selection.allSelected}
                indeterminate={selection.indeterminate}
                onCheckedChange={() => selection.toggleAll()}
              />
            </TableHead>
            <TableHead>项目</TableHead>
            <TableHead>负责人</TableHead>
            <TableHead className="text-end">任务数</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageProjects.map((project) => (
            <TableRow key={project.id} selected={selection.isSelected(project.id)}>
              <TableCell>
                <Checkbox
                  aria-label={`选择${project.name}`}
                  checked={selection.isSelected(project.id)}
                  onCheckedChange={() => selection.toggle(project.id)}
                />
              </TableCell>
              <TableCell>{project.name}</TableCell>
              <TableCell>{project.owner}</TableCell>
              <TableCell className="text-end tabular-nums">{project.tasks}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <TableToolbar>
        <span className="px-2 text-sm text-muted-foreground tabular-nums">
          共 {projects.length} 项，每页 {pageSize} 项
        </span>
        <Pagination
          aria-label="项目表格分页"
          page={page}
          pageCount={pageCount}
          onPageChange={setPage}
        />
      </TableToolbar>
    </div>
  );
}
