import { TokenCounter } from "@lorelum/lumen-ui/components/token-counter";

export default function Example() {
  return (
    <div className="flex flex-wrap gap-6">
      {[{ value: 0, limit: 0 }, { value: 120, limit: 0 }, { value: 120 }].map((props, index) => (
        <TokenCounter key={index} variant="bar" {...props} />
      ))}
    </div>
  );
}
