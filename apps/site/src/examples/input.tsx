import { Input } from "@lorelum/lumen-ui";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@lorelum/lumen-ui/components/field";

export default function States() {
  return (
    <FieldGroup className="max-w-sm">
      <Field invalid>
        <FieldLabel htmlFor="input-invalid">Invalid</FieldLabel>
        <Input
          id="input-invalid"
          type="email"
          defaultValue="example"
          aria-invalid
          aria-describedby="input-invalid-error"
        />
        <FieldError match id="input-invalid-error">
          请输入完整邮箱地址。
        </FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="input-readonly">Read only</FieldLabel>
        <Input id="input-readonly" readOnly value="只读内容可以选择和复制" />
        <FieldDescription>允许聚焦与复制，不允许编辑。</FieldDescription>
      </Field>
      <Field disabled>
        <FieldLabel htmlFor="input-disabled">Disabled</FieldLabel>
        <Input id="input-disabled" disabled defaultValue="Disabled" />
      </Field>
    </FieldGroup>
  );
}
