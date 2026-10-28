import { Citation } from "@lorelum/lumen-ui/components/citation";

export default function CitationBasic() {
  return (
    <p className="max-w-md text-sm leading-7">
      为关键结论附上引用，读者可以就地查看依据。
      <Citation>
        <Citation.Trigger index={1} />
        <Citation.Content>
          <Citation.Title>团队写作规范</Citation.Title>
          <Citation.Description>
            重要事实应附带可核对的来源，并保留足以理解原文的上下文。
          </Citation.Description>
          <p className="text-xs opacity-60">知识库 · 第 3 节 · 2026 年 10 月</p>
        </Citation.Content>
      </Citation>
    </p>
  );
}
