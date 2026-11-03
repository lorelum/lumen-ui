import { useState } from "react";
import { Sources } from "@lorelum/lumen-ui/pro/sources";

const sources = [
  {
    id: "scroll",
    title: "阅读行为",
    description: "追加消息不打断历史阅读",
    content:
      "当读者已经滚离底部时，追加的回复不应强制改变当前位置。读者可以通过明确的回底操作恢复跟随。",
  },
  {
    id: "draft",
    title: "输入行为",
    description: "外观变化保留输入内容",
    content:
      "外观设置只更新样式与主题变量，不重新挂载应用。草稿保存在调用方，新会话操作才主动清空。",
  },
];
export default function SourcesReading() {
  const [selected, setSelected] = useState(sources[0]);
  return (
    <div className="grid w-full max-w-2xl gap-5 sm:grid-cols-2">
      <Sources>
        {sources.map((source, index) => (
          <Sources.Item
            key={source.id}
            title={source.title}
            description={source.description}
            index={index + 1}
            active={selected.id === source.id}
            onClick={() => setSelected(source)}
          />
        ))}
      </Sources>
      <section aria-label="所选来源原文" className="border-l border-separator pl-5">
        <h3 className="text-sm font-medium">{selected.title}</h3>
        <blockquote className="mt-3 text-sm leading-7 text-muted-foreground">
          {selected.content}
        </blockquote>
      </section>
    </div>
  );
}
