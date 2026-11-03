import { TokenCounter } from "@lorelum/lumen-ui/components/token-counter";

export default function Example() {
  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-muted-foreground">悬停或聚焦查看明细</span>
      <TokenCounter
        value={12400}
        limit={32000}
        breakdown={{ input: 10400, output: 2000, cachedInput: 8000 }}
      />
    </div>
  );
}
