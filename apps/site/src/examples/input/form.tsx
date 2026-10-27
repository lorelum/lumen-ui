import { useState } from "react";
import { Button } from "@lorelum/lumen-ui/components/button";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Form } from "@lorelum/lumen-ui/components/form";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function InputForm() {
  const [saved, setSaved] = useState(false);
  return (
    <Form
      className="w-full max-w-sm"
      onFormSubmit={() => setSaved(true)}
      onChange={() => setSaved(false)}
    >
      <Field name="email">
        <Field.Label>联系邮箱</Field.Label>
        <Input type="email" required autoComplete="email" placeholder="name@example.com" />
        <Field.Error match="valueMissing">请输入邮箱。</Field.Error>
        <Field.Error match="typeMismatch">请输入完整的邮箱地址。</Field.Error>
      </Field>
      <Button type="submit" className="self-start">
        保存
      </Button>
      {saved && (
        <p role="status" className="text-sm text-muted-foreground">
          邮箱格式校验通过。
        </p>
      )}
    </Form>
  );
}
