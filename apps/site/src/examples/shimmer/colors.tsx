import { Shimmer } from "@lorelum/lumen-ui/components/shimmer";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <Shimmer>正在准备回答…</Shimmer>
      <Shimmer color="primary">正在执行操作…</Shimmer>
      <Shimmer color="var(--chart-2)">正在生成草稿…</Shimmer>
    </div>
  );
}
