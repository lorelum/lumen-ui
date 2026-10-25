import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@lorelum/lumen-ui/components/field";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";

export default function FieldCheckbox() {
  return (
    <Field name="notifications" orientation="horizontal" className="max-w-sm">
      <Checkbox defaultChecked />
      <FieldContent>
        <FieldLabel>接收项目更新</FieldLabel>
        <FieldDescription>项目有重要变更时，通过邮件通知我。</FieldDescription>
      </FieldContent>
    </Field>
  );
}
