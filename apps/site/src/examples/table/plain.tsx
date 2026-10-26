import { Card, CardHeader, CardTitle, CardContent } from "@lorelum/lumen-ui/components/card";
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@lorelum/lumen-ui/components/table";

export default function TablePlain() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>项目概览</CardTitle>
      </CardHeader>
      <CardContent>
        <Table variant="plain" aria-label="卡片内的项目表">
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
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
