import { useState } from "react";
import { Radio } from "@lorelum/lumen-ui/components/radio";
import { Label } from "@lorelum/lumen-ui/components/label";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Form } from "@lorelum/lumen-ui/components/form";

export default function RadioForm() {
  const [result, setResult] = useState("尚未提交");
  return (
    <Form
      onFormSubmit={(values) => setResult(`已保存：${values.frequency}`)}
      onChange={() => setResult("尚未提交")}
      className="w-xs max-w-full gap-4"
    >
      <Field name="frequency">
        <Field.Label>更新频率（必选）</Field.Label>
        <Field.Description>选择希望收到项目更新的频率。</Field.Description>
        <Radio.Group required>
          <Label>
            <Radio value="daily" />
            每日更新
          </Label>
          <Label>
            <Radio value="weekly" />
            每周汇总
          </Label>
        </Radio.Group>
        <Field.Error match="valueMissing">请选择一种更新频率。</Field.Error>
      </Field>
      <Button type="submit" size="sm" className="self-start">
        保存
      </Button>
      <output aria-live="polite" className="text-sm text-muted-foreground">
        {result}
      </output>
    </Form>
  );
}
