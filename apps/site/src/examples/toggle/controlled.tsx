import { Toggle } from "@lorelum/lumen-ui";
import { useState } from "react";

export default function Example() {
  const [pinned, setPinned] = useState(false);
  const [filters, setFilters] = useState<string[]>(["mine"]);
  return (
    <div className="flex flex-col items-center gap-5">
      <Toggle pressed={pinned} onPressedChange={setPinned}>
        置顶
      </Toggle>
      <Toggle.Group multiple value={filters} onValueChange={setFilters} aria-label="任务筛选">
        <Toggle value="mine">分配给我</Toggle>
        <Toggle value="urgent">紧急</Toggle>
      </Toggle.Group>
      <p className="text-sm text-muted-foreground">
        {pinned ? "已置顶" : "未置顶"} · {filters.length} 个筛选条件
      </p>
    </div>
  );
}
