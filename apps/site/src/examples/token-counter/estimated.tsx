import { TokenCounter } from "@lorelum/lumen-ui/components/token-counter";

export default function Example() {
  return (
    <div className="grid gap-5">
      <div className="flex items-center gap-5">
        <span className="text-sm text-muted-foreground">实测</span>
        <TokenCounter variant="text" value={12400} limit={32000} />
      </div>
      <div className="flex items-center gap-5">
        <span className="text-sm text-muted-foreground">估算</span>
        <TokenCounter variant="text" value={12400} limit={32000} estimated />
      </div>
    </div>
  );
}
