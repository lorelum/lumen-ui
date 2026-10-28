import { HoverCard } from "@lorelum/lumen-ui/components/hover-card";

export default function HoverCardDelay() {
  return (
    <HoverCard>
      <HoverCard.Trigger
        delay={1000}
        closeDelay={500}
        href="#"
        onClick={(event) => event.preventDefault()}
        className="underline underline-offset-4"
      >
        悬停一秒查看
      </HoverCard.Trigger>
      <HoverCard.Content>
        <strong>从容阅读</strong>
        <p>移出触发器后保留半秒，让指针有时间移入面板；移出两者后关闭。</p>
      </HoverCard.Content>
    </HoverCard>
  );
}
