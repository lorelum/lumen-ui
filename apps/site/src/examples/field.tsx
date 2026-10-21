import {
  FieldSet,
  FieldLegend,
  FieldDescription,
  FieldGroup,
  Field,
  FieldLabel,
} from "@lorelum/lumen-ui/components/field";
import { Input } from "@lorelum/lumen-ui/components/input";
export default function FieldExample() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>个人资料</FieldLegend>
      <FieldDescription>字段与说明组成一个完整的输入区域。</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="field-name">显示名称</FieldLabel>
          <Input id="field-name" placeholder="例如：林予" />
        </Field>
        <Field>
          <FieldLabel htmlFor="field-email">联系邮箱</FieldLabel>
          <Input id="field-email" type="email" placeholder="name@example.com" />
          <FieldDescription>用于接收项目相关通知。</FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
