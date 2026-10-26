import { useState } from "react";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Button } from "@lorelum/lumen-ui/components/button";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@lorelum/lumen-ui/components/empty";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@lorelum/lumen-ui/components/table";

const projects = ["组件库", "文档站", "品牌资源"];

export default function TableEmpty() {
  const [query, setQuery] = useState("管理面板");
  const filtered = projects.filter((name) => name.includes(query.trim()));
  return (
    <div className="grid w-full gap-3">
      <Input
        aria-label="搜索项目"
        placeholder="搜索项目"
        value={query}
        onValueChange={setQuery}
        className="max-w-xs"
      />
      <Table aria-label="项目搜索结果">
        <TableHeader>
          <TableRow>
            <TableHead>项目</TableHead>
            <TableHead>状态</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.length ? (
            filtered.map((name) => (
              <TableRow key={name}>
                <TableCell>{name}</TableCell>
                <TableCell>进行中</TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={2}>
                <Empty>
                  <EmptyHeader>
                    <EmptyTitle>没有找到项目</EmptyTitle>
                    <EmptyDescription>试试“组件库”，或清空搜索条件。</EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button variant="glass" color="default" onClick={() => setQuery("")}>
                      清空搜索
                    </Button>
                  </EmptyContent>
                </Empty>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
