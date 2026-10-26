import { Table } from "@lorelum/lumen-ui/components/table";

export default function TableSizes() {
  return (
    <div className="grid w-full gap-5">
      {(["default", "sm"] as const).map((size) => (
        <section key={size} className="grid gap-2">
          <h3 className="text-sm font-medium">{size === "sm" ? "Small" : "Default"}</h3>
          <Table size={size} aria-label={size === "sm" ? "紧凑表格" : "默认表格"}>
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
