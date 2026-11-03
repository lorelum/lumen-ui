import { TokenCounter } from "@lorelum/lumen-ui/components/token-counter";

export default function Example() {
  return (
    <TokenCounter
      value={12400}
      variant="text"
      limit={128000}
      locale="en-US"
      numberFormat={{ notation: "compact", maximumFractionDigits: 1 }}
    />
  );
}
