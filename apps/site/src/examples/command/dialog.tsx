import { useState } from "react";
import { Command } from "@lorelum/lumen-ui/components/command";
import { Dialog } from "@lorelum/lumen-ui/components/dialog";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function Example() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState("尚未执行操作");
  return (
    <div className="flex flex-col items-center gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <Dialog.Trigger render={<Button variant="glass" color="default" />}>
          打开命令面板
        </Dialog.Trigger>
        <Dialog.Content size="sm">
          <Dialog.Header>
            <Dialog.Title>文档操作</Dialog.Title>
            <Dialog.Description>搜索操作，按 Enter 执行。</Dialog.Description>
          </Dialog.Header>
          <Command variant="plain" label="文档操作">
            <Command.Input placeholder="搜索操作…" />
            <Command.List>
              <Command.Empty />
              {["新建文档", "添加收藏", "归档文档"].map((action) => (
                <Command.Item
                  key={action}
                  value={action}
                  onSelect={() => {
                    setResult(`已执行：${action}`);
                    setOpen(false);
                  }}
                >
                  {action}
                </Command.Item>
              ))}
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog>
      <p role="status" className="text-sm text-muted-foreground">
        {result}
      </p>
    </div>
  );
}
