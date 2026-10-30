import { useState } from "react";
import { CopyIcon, FilePlusIcon, ArchiveIcon, TrashIcon } from "lucide-react";
import { Command } from "@lorelum/lumen-ui/components/command";

export default function Example() {
  const [action, setAction] = useState("选择一个操作");
  return (
    <div className="w-full max-w-sm space-y-3">
      <Command label="工作区操作" loop>
        <Command.Input placeholder="搜索名称或输入 New…" />
        <Command.List>
          <Command.Empty>没有匹配项，请换一个关键词。</Command.Empty>
          <Command.Group heading="文档">
            <Command.Item
              value="新建文档"
              keywords={["New", "Create"]}
              onSelect={() => setAction("已新建文档")}
            >
              <FilePlusIcon />
              新建文档<Command.Shortcut>⌘N</Command.Shortcut>
            </Command.Item>
            <Command.Item
              value="复制文档"
              keywords={["Copy"]}
              onSelect={() => setAction("已创建副本")}
            >
              <CopyIcon />
              复制文档<Command.Shortcut>⌘D</Command.Shortcut>
            </Command.Item>
          </Command.Group>
          <Command.Separator />
          <Command.Group heading="整理">
            <Command.Item value="归档文档" onSelect={() => setAction("已归档文档")}>
              <ArchiveIcon />
              归档文档
            </Command.Item>
            <Command.Item value="删除文档" disabled>
              <TrashIcon />
              删除文档<span className="ml-auto text-xs text-muted-foreground">无权限</span>
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
      <p role="status" className="text-sm text-muted-foreground">
        {action}
      </p>
    </div>
  );
}
