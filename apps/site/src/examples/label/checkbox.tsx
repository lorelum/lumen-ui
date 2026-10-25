import { Label } from "@lorelum/lumen-ui/components/label";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";

export default function LabelCheckbox() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="label-notifications" />
      <Label htmlFor="label-notifications">接收项目更新</Label>
    </div>
  );
}
