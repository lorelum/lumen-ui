import { Input } from "@lorelum/lumen-ui";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function States() {
  return (
    <Field.Group className="max-w-sm">
      <Field invalid>
        <Field.Label htmlFor="input-invalid">Invalid</Field.Label>
        <Input
          id="input-invalid"
          type="email"
          defaultValue="example"
          aria-invalid
          aria-describedby="input-invalid-error"
        />
        <Field.Error match id="input-invalid-error">
          请输入完整邮箱地址。
        </Field.Error>
      </Field>
      <Field>
        <Field.Label htmlFor="input-readonly">Read only</Field.Label>
        <Input id="input-readonly" readOnly value="只读内容可以选择和复制" />
        <Field.Description>允许聚焦与复制，不允许编辑。</Field.Description>
      </Field>
      <Field disabled>
        <Field.Label htmlFor="input-disabled">Disabled</Field.Label>
        <Input id="input-disabled" disabled defaultValue="Disabled" />
      </Field>
    </Field.Group>
  );
}
