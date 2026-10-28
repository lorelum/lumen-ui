import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Form } from "@lorelum/lumen-ui/components/form";
import { NumberInput } from "@lorelum/lumen-ui/components/number-input";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function Example() {
  const [saved, setSaved] = useState<number | null>(null);
  return (
    <Form<{ seats: number }>
      className="w-72 max-w-full gap-4"
      onFormSubmit={(values) => setSaved(Number(values.seats))}
      onChange={() => setSaved(null)}
    >
      <Field name="seats">
        <Field.Label>预订人数</Field.Label>
        <NumberInput name="seats" required min={1} max={8} step={1} allowOutOfRange>
          <NumberInput.Group>
            <NumberInput.Decrement />
            <NumberInput.Input placeholder="1–8 人" />
            <NumberInput.Increment />
          </NumberInput.Group>
        </NumberInput>
        <Field.Description>输入 1–8 的整数；超出范围时保留输入并显示错误。</Field.Description>
        <Field.Error match="valueMissing">请输入预订人数。</Field.Error>
        <Field.Error match="rangeUnderflow">至少预订 1 人。</Field.Error>
        <Field.Error match="rangeOverflow">每次最多预订 8 人。</Field.Error>
        <Field.Error match="stepMismatch">请输入整数人数。</Field.Error>
      </Field>
      <Button type="submit" size="sm" className="self-start">
        确认预订
      </Button>
      <output aria-live="polite" className="text-sm text-muted-foreground">
        {saved === null ? "尚未提交" : `已预订 ${saved} 人`}
      </output>
    </Form>
  );
}
