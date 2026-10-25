import { useState } from "react";
import { Form } from "@lorelum/lumen-ui/components/form";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@lorelum/lumen-ui/components/field";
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
        <FieldLabel>用户名</FieldLabel>
        <Input required defaultValue="taken" />
        <FieldDescription>本地模拟：提交 taken 会返回占用错误，不发送网络请求。</FieldDescription>
        <FieldError />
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
