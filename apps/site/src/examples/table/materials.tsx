import { Table } from "@lorelum/lumen-ui/components/table";

const materials = ["panel", "balanced", "clear", "smoked"] as const;

export default function TableMaterials() {
  return (
    <div className="grid w-full gap-5 sm:grid-cols-2">
      {materials.map((material) => (
        <section key={material} className="grid min-w-0 gap-2">
          <h3 className="text-sm font-medium">{material[0].toUpperCase() + material.slice(1)}</h3>
          <Table material={material} size="sm" aria-label={`${material} 材质表格`}>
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
            </Table.Body>
          </Table>
        </section>
      ))}
    </div>
  );
}
