import { useState } from "react";
import { Form } from "@lorelum/lumen-ui/components/form";
import { Field, FieldError, FieldLabel } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function FormBasic() {
  const [saved, setSaved] = useState<string | null>(null);
  return (
    <Form<{ name: string; email: string }>
      className="w-full max-w-sm"
      onFormSubmit={(values) => setSaved(values.name)}
      onChange={() => setSaved(null)}
      onReset={() => setSaved(null)}
    >
      <Field name="name">
        <FieldLabel>显示名称</FieldLabel>
        <Input required placeholder="你的名字" />
        <FieldError match="valueMissing">请输入显示名称。</FieldError>
      </Field>
      <Field name="email">
        <FieldLabel>邮箱</FieldLabel>
        <Input type="email" required placeholder="name@example.com" />
        <FieldError match="valueMissing">请输入邮箱。</FieldError>
        <FieldError match="typeMismatch">请输入完整的邮箱地址。</FieldError>
      </Field>
      <div className="flex gap-3">
        <Button type="submit">保存</Button>
        <Button type="reset" variant="glass" color="default">
          重置
        </Button>
      </div>
      {saved && (
        <p role="status" className="text-sm text-muted-foreground">
          已保存 {saved} 的资料。
        </p>
      )}
    </Form>
  );
}
