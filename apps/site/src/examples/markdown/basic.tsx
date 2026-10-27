import { Markdown } from "@lorelum/lumen-ui/components/markdown";

export default function MarkdownBasic() {
  return (
    <Markdown className="max-w-xl">
      {
        "### 一段清晰的回复\n\n用 **Markdown** 组织内容，保留 `代码`、列表和引用。\n\n- 先说明结果\n- 再给出下一步\n\n> 简洁的结构让长回复更容易阅读。"
      }
    </Markdown>
  );
}
