import { useState } from "react";
import { Command } from "@lorelum/lumen-ui/components/command";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function Example() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("重命名");
  const [result, setResult] = useState("尚未执行");
  return (
    <div className="w-full max-w-sm space-y-3">
      <Command label="受控操作列表" value={active} onValueChange={setActive}>
        <Command.Input
          aria-label="搜索操作"
          placeholder="搜索操作…"
          value={query}
          onValueChange={setQuery}
        />
        <Command.List>
          <Command.Empty />
          {["重命名", "添加收藏", "取消收藏"].map((action) => (
            <Command.Item key={action} value={action} onSelect={setResult}>
              {action}
            </Command.Item>
          ))}
        </Command.List>
      </Command>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          size="sm"
          variant="glass"
          color="default"
          onClick={() => {
            setQuery("");
            setActive("重命名");
          }}
        >
          重置搜索
        </Button>
        <span className="text-sm text-muted-foreground">高亮：{active || "无"}</span>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        执行：{result}
      </p>
    </div>
  );
}
