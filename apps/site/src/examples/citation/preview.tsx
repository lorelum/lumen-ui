import { Citation } from "@lorelum/lumen-ui/components/citation";

export default function CitationPreview() {
  return (
    <div className="flex flex-wrap gap-6 text-sm leading-7">
      <p>
        Panel · 上方
        <Citation>
          <Citation.Trigger index={4} />
          <Citation.Content side="top" align="start" showArrow>
            <Citation.Title>设计评审记录</Citation.Title>
            <Citation.Description>
              默认 Panel 适合阅读来源标题、摘要和补充信息。
            </Citation.Description>
          </Citation.Content>
        </Citation>
      </p>
      <p>
        Smoked · 下方
        <Citation>
          <Citation.Trigger index={5} />
          <Citation.Content side="bottom" material="smoked">
            <Citation.Title>设计评审记录</Citation.Title>
            <Citation.Description>Smoked 为较密集的来源信息提供烟感表面。</Citation.Description>
          </Citation.Content>
        </Citation>
      </p>
      <p>
        来源待补充
        <Citation>
          <Citation.Trigger index={6} disabled />
        </Citation>
      </p>
    </div>
  );
}
