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

export default function FormValidation() {
  const [saved, setSaved] = useState(false);
  return (
    <Form
      className="w-full max-w-sm"
      validationMode="onBlur"
      onFormSubmit={() => setSaved(true)}
      onChange={() => setSaved(false)}
    >
      <Field
        name="slug"
        validate={(value) =>
          typeof value === "string" && /^[a-z][a-z0-9-]*$/.test(value)
            ? null
            : "以小写字母开头，只使用小写字母、数字和连字符。"
        }
      >
        <FieldLabel>项目标识</FieldLabel>
        <Input required placeholder="my-project" />
        <FieldDescription>离开输入框后校验，也会在提交时检查。</FieldDescription>
        <FieldError />
      </Field>
      <Button type="submit" className="self-start">
        创建项目
      </Button>
      {saved && (
        <p role="status" className="text-sm text-muted-foreground">
          项目标识已保存。
        </p>
      )}
    </Form>
  );
}
