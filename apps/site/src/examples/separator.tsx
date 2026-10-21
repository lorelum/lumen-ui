import { Separator } from "@lorelum/lumen-ui/components/separator";
export default function SeparatorExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <p className="text-sm">独立内容之间的分隔。</p>
      <Separator />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>概览</span>
        <Separator orientation="vertical" />
        <span>文档</span>
        <Separator orientation="vertical" />
        <span>组件</span>
      </div>
    </div>
  );
}
