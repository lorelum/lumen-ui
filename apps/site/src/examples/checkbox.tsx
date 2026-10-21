import { useState } from "react";
import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import {
  Field,
  FieldLabel,
  FieldGroup,
  FieldDescription,
} from "@lorelum/lumen-ui/components/field";
export default function CheckboxExample() {
  const [checked, setChecked] = useState(false);
  return (
    <FieldGroup className="max-w-sm">
      <Field orientation="horizontal">
        <Checkbox id="checkbox-notifications" checked={checked} onCheckedChange={setChecked} />
        <FieldLabel htmlFor="checkbox-notifications">接收项目更新</FieldLabel>
      </Field>
      <FieldDescription>
        {checked ? "项目更新通知已开启。" : "勾选后开启项目更新通知。"}
      </FieldDescription>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-mixed" indeterminate aria-label="部分项目已选中" />
        <FieldLabel htmlFor="checkbox-mixed">部分选中</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Checkbox id="checkbox-disabled" disabled />
        <FieldLabel htmlFor="checkbox-disabled">不可用</FieldLabel>
      </Field>
    </FieldGroup>
  );
}
