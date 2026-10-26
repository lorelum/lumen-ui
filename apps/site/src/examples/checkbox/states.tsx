import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function CheckboxStates() {
  return (
    <div className="flex w-fit max-w-full flex-col gap-3">
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-checked" defaultChecked />
        <Field.Label htmlFor="checkbox-state-checked">Checked</Field.Label>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-unchecked" />
        <Field.Label htmlFor="checkbox-state-unchecked">Unchecked</Field.Label>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-mixed" indeterminate />
        <Field.Label htmlFor="checkbox-state-mixed">Mixed</Field.Label>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-disabled-checked" defaultChecked disabled />
        <Field.Label htmlFor="checkbox-state-disabled-checked">Disabled Checked</Field.Label>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-disabled-unchecked" disabled />
        <Field.Label htmlFor="checkbox-state-disabled-unchecked">Disabled Unchecked</Field.Label>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-read-only" defaultChecked readOnly />
        <Field.Label htmlFor="checkbox-state-read-only">Read Only</Field.Label>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-invalid" defaultChecked aria-invalid />
        <Field.Label htmlFor="checkbox-state-invalid">Invalid Checked</Field.Label>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-invalid-unchecked" aria-invalid />
        <Field.Label htmlFor="checkbox-state-invalid-unchecked">Invalid Unchecked</Field.Label>
      </Field>
    </div>
  );
}
