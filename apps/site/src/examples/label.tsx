import { Label } from "@lorelum/lumen-ui/components/label";
import { Input } from "@lorelum/lumen-ui/components/input";
export default function LabelExample() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="label-name">显示名称</Label>
      <Input id="label-name" placeholder="点击标签也能聚焦输入框" />
    </div>
  );
}
