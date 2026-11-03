import { TokenCounter } from "@lorelum/lumen-ui/components/token-counter";

export default function Example() {
  return (
    <TokenCounter value={12400} limit={32000} locale="en-US">
      <TokenCounter.Circular />
      <div className="grid gap-0.5">
        <TokenCounter.Value />
        <TokenCounter.Remaining />
      </div>
    </TokenCounter>
  );
}
