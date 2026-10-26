import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@lorelum/lumen-ui/components/table";

const materials = ["panel", "balanced", "clear", "smoked"] as const;

export default function TableMaterials() {
  return (
    <div className="grid w-full gap-5 sm:grid-cols-2">
      {materials.map((material) => (
        <section key={material} className="grid min-w-0 gap-2">
          <h3 className="text-sm font-medium">{material[0].toUpperCase() + material.slice(1)}</h3>
          <Table material={material} size="sm" aria-label={`${material} 材质表格`}>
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
