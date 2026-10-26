import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@lorelum/lumen-ui/components/table";

export default function TableStriped() {
  return (
    <Table striped aria-label="斑马纹项目表">
      <TableHeader>
        <TableRow>
          <TableHead>项目</TableHead>
          <TableHead>负责人</TableHead>
          <TableHead className="text-end">任务数</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {["组件库", "文档站", "品牌资源", "管理面板"].map((name, index) => (
          <TableRow key={name}>
            <TableCell>{name}</TableCell>
            <TableCell>{["林予", "陈序", "周宁", "林予"][index]}</TableCell>
            <TableCell className="text-end tabular-nums">{[24, 12, 8, 16][index]}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
