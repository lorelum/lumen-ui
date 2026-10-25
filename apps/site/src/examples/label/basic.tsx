import { Label } from "@lorelum/lumen-ui/components/label";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function LabelBasic() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Label htmlFor="label-display-name">显示名称</Label>
      <Input id="label-display-name" placeholder="点击标签可聚焦输入框" />
    </div>
  );
}
