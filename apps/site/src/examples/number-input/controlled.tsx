import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { NumberInput } from "@lorelum/lumen-ui/components/number-input";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Example() {
  const [value, setValue] = useState<number | null>(3);
  return (
    <div className="grid w-64 max-w-full gap-4">
      <Field>
        <Field.Label>并发任务数</Field.Label>
        <NumberInput value={value} onValueChange={setValue} min={1} max={16}>
          <NumberInput.Group>
            <NumberInput.Decrement />
            <NumberInput.Input placeholder="不限" />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
      </Field>
      <div className="flex gap-2">
        <Button variant="flat" size="sm" onClick={() => setValue(null)}>
          清空
        </Button>
        <Button variant="flat" size="sm" onClick={() => setValue(3)}>
          恢复默认
        </Button>
      </div>
      <output className="text-sm text-muted-foreground">
        实际值：{value === null ? "null（未设置）" : value}
      </output>
    </div>
  );
}
