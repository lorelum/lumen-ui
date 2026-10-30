import { useState } from "react";
import { Command } from "@lorelum/lumen-ui/components/command";
import { Card } from "@lorelum/lumen-ui/components/card";

export default function Example() {
  const [result, setResult] = useState("选择显示方式");
  return (
    <div className="w-full max-w-sm space-y-4">
      <Command label="雾面命令列表" material="balanced">
        <Command.Input variant="glass" placeholder="搜索视图…" />
        <Command.List>
          <Command.Empty />
          <Command.Item value="列表视图" onSelect={setResult}>
            列表视图
          </Command.Item>
          <Command.Item value="网格视图" onSelect={setResult}>
            网格视图
          </Command.Item>
        </Command.List>
      </Command>
      <Card size="sm">
        <Card.Header>
          <Card.Title>嵌入现有表面</Card.Title>
        </Card.Header>
        <Card.Content>
          <Command variant="plain" label="卡片内命令列表">
            <Command.Input size="sm" placeholder="搜索视图…" />
            <Command.List>
              <Command.Empty />
              <Command.Item value="紧凑视图" onSelect={setResult}>
                紧凑视图
              </Command.Item>
              <Command.Item value="舒适视图" onSelect={setResult}>
                舒适视图
              </Command.Item>
            </Command.List>
          </Command>
        </Card.Content>
      </Card>
      <p role="status" className="text-sm text-muted-foreground">
        {result}
      </p>
    </div>
  );
}
