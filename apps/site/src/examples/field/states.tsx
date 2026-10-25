import { Field, FieldError, FieldGroup, FieldLabel } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function FieldStates() {
  return (
    <FieldGroup className="max-w-sm">
      <Field disabled>
        <FieldLabel>Disabled</FieldLabel>
        <Input defaultValue="不可编辑" />
      </Field>
      <Field>
        <FieldLabel>Read Only</FieldLabel>
        <Input readOnly value="可以选择和复制" />
      </Field>
      <Field invalid>
        <FieldLabel>Invalid</FieldLabel>
        <Input type="email" defaultValue="example" />
        <FieldError match>请输入完整邮箱地址。</FieldError>
      </Field>
    </FieldGroup>
  );
}
