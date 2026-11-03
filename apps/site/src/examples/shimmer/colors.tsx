import { Shimmer } from "@lorelum/lumen-ui/components/shimmer";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <Shimmer>Default</Shimmer>
      <Shimmer color="primary">Primary</Shimmer>
      <Shimmer color="var(--chart-2)">Custom</Shimmer>
    </div>
  );
}
