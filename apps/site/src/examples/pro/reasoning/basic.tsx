import { Reasoning } from "@lorelum/lumen-ui/pro/reasoning";
import { Markdown } from "@lorelum/lumen-ui/components/markdown";
export default function ReasoningBasic() {
  return (
    <Reasoning title="核对阅读行为" status="completed" className="w-full max-w-xl">
      <Markdown>
        {"先检查列表的滚动边界，再核对较早记录插入时的阅读位置。这里只展示来源提供的公开摘要。"}
      </Markdown>
    </Reasoning>
  );
}
