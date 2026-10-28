import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Label } from "@lorelum/lumen-ui/components/label";

export default function RadioDisabled() {
  return (
    <div className="flex flex-wrap gap-8">
      <Radio.Group defaultValue="email" aria-label="单项禁用">
        <Label>
          <Radio value="email" />
          邮件
        </Label>
        <Label>
          <Radio value="sms" disabled />
          短信（未开通）
        </Label>
      </Radio.Group>
      <Radio.Group defaultValue="daily" disabled aria-label="整组禁用">
        <Label>
          <Radio value="daily" />
          每日更新
        </Label>
        <Label>
          <Radio value="weekly" />
          每周汇总
        </Label>
      </Radio.Group>
    </div>
  );
}
