import { useState } from "react";
import { Sources } from "@lorelum/lumen-ui/pro/sources";

const sources = [
  { id: "layout", title: "布局约定", description: "导航与消息滚动的约定" },
  { id: "delivery", title: "交付记录", description: "安装与实际交互验证" },
];
export default function SourcesBasic() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <div className="w-full max-w-xl space-y-3">
      <Sources>
        {sources.map((source, index) => (
          <Sources.Item
            key={source.id}
            title={source.title}
            description={source.description}
            index={index + 1}
            active={selected === source.id}
            onClick={() => setSelected(source.id)}
          />
        ))}
      </Sources>
      <p role="status" className="text-sm text-muted-foreground">
        {selected
          ? `已选择：${sources.find((source) => source.id === selected)?.title}`
          : "选择一个来源。"}
      </p>
    </div>
  );
}
