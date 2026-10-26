import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function FieldStates() {
  return (
    <Field.Group className="max-w-sm">
      <Field disabled>
        <Field.Label>Disabled</Field.Label>
        <Input defaultValue="不可编辑" />
      </Field>
      <Field>
        <Field.Label>Read Only</Field.Label>
        <Input readOnly value="可以选择和复制" />
      </Field>
      <Field invalid>
        <Field.Label>Invalid</Field.Label>
        <Input type="email" defaultValue="example" />
        <Field.Error match>请输入完整邮箱地址。</Field.Error>
      </Field>
    </Field.Group>
  );
}
