import { HoverCard } from "@lorelum/lumen-ui/components/hover-card";

export default function HoverCardArrow() {
  return (
    <HoverCard>
      <HoverCard.Trigger
        href="#"
        onClick={(event) => event.preventDefault()}
        className="underline underline-offset-4"
      >
        悬停阅读团队简介
      </HoverCard.Trigger>
      <HoverCard.Content showArrow>
        <strong>Lumen 设计团队</strong>
        <p>箭头指向触发器，与面板使用同一材质轮廓。</p>
      </HoverCard.Content>
    </HoverCard>
  );
}
