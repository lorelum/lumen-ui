import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Field, FieldLabel } from "@lorelum/lumen-ui/components/field";

export default function CheckboxBasic() {
  return (
    <div className="flex w-fit max-w-full flex-col gap-3">
      <Field orientation="horizontal">
        <Checkbox id="checkbox-basic-updates" defaultChecked />
        <FieldLabel htmlFor="checkbox-basic-updates">接收项目更新</FieldLabel>
      </Field>
    </div>
  );
}
