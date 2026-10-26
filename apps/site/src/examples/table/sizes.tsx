import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@lorelum/lumen-ui/components/table";

export default function TableSizes() {
  return (
    <div className="grid w-full gap-5">
      {(["default", "sm"] as const).map((size) => (
        <section key={size} className="grid gap-2">
          <h3 className="text-sm font-medium">{size === "sm" ? "Small" : "Default"}</h3>
          <Table size={size} aria-label={size === "sm" ? "紧凑表格" : "默认表格"}>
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
        </section>
      ))}
    </div>
  );
}
