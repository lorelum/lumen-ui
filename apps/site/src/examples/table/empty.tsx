import { useState } from "react";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Empty } from "@lorelum/lumen-ui/components/empty";
import { Table } from "@lorelum/lumen-ui/components/table";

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
        <Table.Header>
          <Table.Row>
            <Table.Head>项目</Table.Head>
            <Table.Head>状态</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {filtered.length ? (
            filtered.map((name) => (
              <Table.Row key={name}>
                <Table.Cell>{name}</Table.Cell>
                <Table.Cell>进行中</Table.Cell>
              </Table.Row>
            ))
          ) : (
            <Table.Row>
              <Table.Cell colSpan={2}>
                <Empty>
                  <Empty.Header>
                    <Empty.Title>没有找到项目</Empty.Title>
                    <Empty.Description>试试“组件库”，或清空搜索条件。</Empty.Description>
                  </Empty.Header>
                  <Empty.Content>
                    <Button variant="glass" color="default" onClick={() => setQuery("")}>
                      清空搜索
                    </Button>
                  </Empty.Content>
                </Empty>
              </Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>
    </div>
  );
}
