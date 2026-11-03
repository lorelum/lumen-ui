import { TokenCounter } from "@lorelum/lumen-ui/components/token-counter";

export default function Example() {
  return (
    <div className="flex max-w-full flex-wrap items-center gap-10">
      <div className="grid gap-3">
        <span className="text-xs text-muted-foreground">Circular</span>
        <TokenCounter value={12400} limit={32000} locale="en-US" />
      </div>
      <div className="grid gap-3">
        <span className="text-xs text-muted-foreground">Text</span>
        <TokenCounter variant="text" value={12400} limit={32000} locale="en-US" />
      </div>
      <div className="grid gap-3">
        <span className="text-xs text-muted-foreground">Bar</span>
        <TokenCounter variant="bar" value={12400} limit={32000} locale="en-US" />
      </div>
    </div>
  );
}
