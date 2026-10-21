import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";
export default function InputExample() {
  return (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel htmlFor="input-name">项目名称</FieldLabel>
        <Input id="input-name" placeholder="输入项目名称" />
        <FieldDescription>支持原生输入事件和表单属性。</FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="input-invalid">邮箱</FieldLabel>
        <Input id="input-invalid" type="email" defaultValue="example" aria-invalid />
        <FieldError>请输入完整邮箱地址。</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="input-disabled">只读示例</FieldLabel>
        <Input id="input-disabled" disabled value="不可修改" />
      </Field>
    </FieldGroup>
  );
}
