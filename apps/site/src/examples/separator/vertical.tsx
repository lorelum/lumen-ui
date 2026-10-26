import { Separator } from "@lorelum/lumen-ui/components/separator";

export default function SeparatorVertical() {
  return (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>12 个项目</span>
      <Separator orientation="vertical" />
      <span>3 位成员</span>
      <Separator orientation="vertical" />
      <span>8 项待办</span>
    </div>
  );
}
