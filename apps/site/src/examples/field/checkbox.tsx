import { Field } from "@lorelum/lumen-ui/components/field";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";

export default function FieldCheckbox() {
  return (
    <Field name="notifications" orientation="horizontal" className="max-w-sm">
      <Checkbox defaultChecked />
      <Field.Content>
        <Field.Label>接收项目更新</Field.Label>
        <Field.Description>项目有重要变更时，通过邮件通知我。</Field.Description>
      </Field.Content>
    </Field>
  );
}
