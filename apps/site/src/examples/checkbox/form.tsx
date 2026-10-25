import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Form } from "@lorelum/lumen-ui/components/form";
import { Field, FieldContent, FieldError, FieldLabel } from "@lorelum/lumen-ui/components/field";

export default function CheckboxForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <Form<{ updates: boolean }>
      onFormSubmit={() => setSubmitted(true)}
      onChange={() => setSubmitted(false)}
      className="w-xs max-w-full gap-4"
    >
      <Field name="updates" orientation="horizontal">
        <Checkbox id="checkbox-form-updates" required />
        <FieldContent>
          <FieldLabel>接收项目更新（必选）</FieldLabel>
          <FieldError match="valueMissing">请勾选接收项目更新。</FieldError>
        </FieldContent>
      </Field>
      <Button type="submit" size="sm" className="self-start">
        提交
      </Button>
      <output aria-live="polite" className="text-sm text-muted-foreground">
        {submitted ? "已保存通知设置" : "尚未提交"}
      </output>
    </Form>
  );
}
