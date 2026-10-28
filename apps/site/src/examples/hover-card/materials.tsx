import { HoverCard } from "@lorelum/lumen-ui/components/hover-card";

const options = ["panel", "balanced", "smoked"] as const;
export default function HoverCardExample() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {options.map((value) => (
        <HoverCard key={value}>
          <HoverCard.Trigger
            href="#"
            onClick={(event) => event.preventDefault()}
            className="underline underline-offset-4"
          >
            Hover {value[0].toUpperCase() + value.slice(1)}
          </HoverCard.Trigger>
          <HoverCard.Content material={value}>
            <strong>{value[0].toUpperCase() + value.slice(1)}</strong>
            <p>这里是团队简介，指针移入后可以继续阅读。空间不足时，面板会自动避让。</p>
          </HoverCard.Content>
        </HoverCard>
      ))}
    </div>
  );
}
