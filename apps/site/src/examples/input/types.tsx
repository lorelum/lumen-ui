import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function InputTypes() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Field>
        <Field.Label>邮箱</Field.Label>
        <Input type="email" autoComplete="email" placeholder="name@example.com" />
      </Field>
      <Field>
        <Field.Label>搜索</Field.Label>
        <Input type="search" placeholder="搜索项目" />
      </Field>
      <Field>
        <Field.Label>网址</Field.Label>
        <Input type="url" autoComplete="url" placeholder="https://example.com" />
      </Field>
      <Field>
        <Field.Label>电话</Field.Label>
        <Input type="tel" autoComplete="tel" placeholder="输入联系电话" />
      </Field>
    </div>
  );
}
