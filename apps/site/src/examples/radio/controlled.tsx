import { useState } from "react";
import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Label } from "@lorelum/lumen-ui/components/label";

export default function RadioControlled() {
  const [value, setValue] = useState("email");
  return (
    <div className="flex flex-col gap-4">
      <Radio.Group
        value={value}
        onValueChange={setValue}
        aria-label="接收方式"
        className="flex-row flex-wrap gap-6"
      >
        <Label>
          <Radio value="email" />
          邮件
        </Label>
        <Label>
          <Radio value="inbox" />
          站内消息
        </Label>
        <Label>
          <Radio value="off" />
          关闭
        </Label>
      </Radio.Group>
      <output aria-live="polite" className="text-sm text-muted-foreground">
        当前选择：{value}
      </output>
    </div>
  );
}
