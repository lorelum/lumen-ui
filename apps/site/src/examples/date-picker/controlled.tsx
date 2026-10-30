import { useState } from "react";
import { DatePicker } from "@lorelum/lumen-ui/components/date-picker";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function Example() {
  const [value, setValue] = useState<Date | null>(new Date(2026, 10, 12));
  return (
    <div className="flex w-80 max-w-full flex-col gap-3">
      <DatePicker label="交付日期" value={value} onValueChange={setValue} />
      <Button variant="flat" size="sm" onClick={() => setValue(new Date(2026, 11, 1))}>
        改为 12 月 1 日
      </Button>
      <output className="text-sm text-muted-foreground" aria-live="polite">
        {value ? value.toLocaleDateString("zh-CN") : "尚未选择日期"}
      </output>
    </div>
  );
}
