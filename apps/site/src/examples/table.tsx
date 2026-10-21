import {
  Table,
  TableCaption,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableFooter,
} from "@lorelum/lumen-ui/components/table";
import { Badge } from "@lorelum/lumen-ui/components/badge";
export default function TableExample() {
  return (
    <Table>
      <TableCaption>示例项目清单</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>项目</TableHead>
          <TableHead>状态</TableHead>
          <TableHead>负责人</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>组件库文档</TableCell>
          <TableCell>
            <Badge>进行中</Badge>
          </TableCell>
          <TableCell>林予</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>基础样式</TableCell>
          <TableCell>
            <Badge variant="success">已完成</Badge>
          </TableCell>
          <TableCell>陈序</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>共 2 个项目</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
