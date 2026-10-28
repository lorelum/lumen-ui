import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Label } from "@lorelum/lumen-ui/components/label";

export default function RadioBasic() {
  return (
    <Radio.Group defaultValue="daily" aria-label="更新频率">
      <Label>
        <Radio value="daily" />
        每日更新
      </Label>
      <Label>
        <Radio value="weekly" />
        每周汇总
      </Label>
      <Label>
        <Radio value="off" />
        关闭通知
      </Label>
    </Radio.Group>
  );
}
