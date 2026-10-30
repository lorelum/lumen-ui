import { useState } from "react";
import { Command } from "@lorelum/lumen-ui/components/command";

export default function Example() {
  const [action, setAction] = useState("尚未执行操作");
  return (
    <div className="w-full max-w-sm space-y-3">
      <Command label="文档操作">
        <Command.Input placeholder="搜索操作…" />
        <Command.List>
          <Command.Empty />
          <Command.Item value="新建文档" onSelect={() => setAction("已新建文档")}>
            新建文档
          </Command.Item>
          <Command.Item value="复制文档" onSelect={() => setAction("已创建文档副本")}>
            复制文档
          </Command.Item>
          <Command.Item value="归档文档" onSelect={() => setAction("已归档文档")}>
            归档文档
          </Command.Item>
        </Command.List>
      </Command>
      <p role="status" className="text-sm text-muted-foreground">
        {action}
      </p>
    </div>
  );
}
