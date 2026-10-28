import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Label } from "@lorelum/lumen-ui/components/label";

export default function RadioReadonly() {
  return (
    <Radio.Group defaultValue="weekly" readOnly aria-label="只读更新频率">
      <Label>
        <Radio value="daily" />
        每日更新
      </Label>
      <Label>
        <Radio value="weekly" />
        每周汇总
      </Label>
    </Radio.Group>
  );
}
