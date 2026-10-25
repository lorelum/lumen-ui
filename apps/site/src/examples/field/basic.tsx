import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";

export default function FieldBasic() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>个人资料</FieldLegend>
      <FieldGroup>
        <Field name="displayName">
          <FieldLabel>显示名称</FieldLabel>
          <Input placeholder="你的名字" />
          <FieldDescription>显示在评论和团队成员列表中。</FieldDescription>
        </Field>
        <Field name="email">
          <FieldLabel>联系邮箱</FieldLabel>
          <Input type="email" placeholder="name@example.com" />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
