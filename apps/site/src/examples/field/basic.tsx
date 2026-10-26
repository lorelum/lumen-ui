import { Field } from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function FieldBasic() {
  return (
    <Field.Set className="w-full max-w-sm">
      <Field.Legend>个人资料</Field.Legend>
      <Field.Group>
        <Field name="displayName">
          <Field.Label>显示名称</Field.Label>
          <Input placeholder="你的名字" />
          <Field.Description>显示在评论和团队成员列表中。</Field.Description>
        </Field>
        <Field name="email">
          <Field.Label>联系邮箱</Field.Label>
          <Input type="email" placeholder="name@example.com" />
        </Field>
      </Field.Group>
    </Field.Set>
  );
}
