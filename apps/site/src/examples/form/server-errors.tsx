import { useState } from "react";
import { Form } from "@lorelum/lumen-ui/components/form";
import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";
import { Button } from "@lorelum/lumen-ui/components/button";

export default function FormServerErrors() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  return (
    <Form<{ username: string }>
      className="w-full max-w-sm"
      errors={errors}
      onFormSubmit={({ username }) => {
        const taken = username.trim().toLowerCase() === "taken";
        setErrors(taken ? { username: "这个用户名已被占用，请换一个。" } : {});
        setSaved(!taken);
      }}
      onChange={() => {
        setSaved(false);
        setErrors({});
      }}
    >
      <Field name="username">
        <Field.Label>用户名</Field.Label>
        <Input required defaultValue="taken" />
        <Field.Description>本地模拟：提交 taken 会返回占用错误，不发送网络请求。</Field.Description>
        <Field.Error />
      </Field>
      <Button type="submit" className="self-start">
        检查用户名
      </Button>
      {saved && (
        <p role="status" className="text-sm text-muted-foreground">
          这个用户名可以使用。
        </p>
      )}
    </Form>
  );
}
