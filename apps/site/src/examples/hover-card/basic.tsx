import { HoverCard } from "@lorelum/lumen-ui/components/hover-card";

export default function HoverCardBasic() {
  return (
    <HoverCard>
      <HoverCard.Trigger
        href="#"
        onClick={(event) => event.preventDefault()}
        className="underline underline-offset-4"
      >
        悬停阅读团队简介
      </HoverCard.Trigger>
      <HoverCard.Content>
        <strong>Lumen 设计团队</strong>
        <p>我们维护组件、材质和文档，让不同界面保持一致的交互体验。</p>
        <p className="text-xs opacity-65">可以把指针移入面板，继续阅读或选择文字。</p>
      </HoverCard.Content>
    </HoverCard>
  );
}
