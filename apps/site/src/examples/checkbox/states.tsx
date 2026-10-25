import { Checkbox } from "@lorelum/lumen-ui/components/checkbox";
import { Field, FieldLabel } from "@lorelum/lumen-ui/components/field";

export default function CheckboxStates() {
  return (
    <div className="flex w-fit max-w-full flex-col gap-3">
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-checked" defaultChecked />
        <FieldLabel htmlFor="checkbox-state-checked">Checked</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-unchecked" />
        <FieldLabel htmlFor="checkbox-state-unchecked">Unchecked</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-mixed" indeterminate />
        <FieldLabel htmlFor="checkbox-state-mixed">Mixed</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-disabled-checked" defaultChecked disabled />
        <FieldLabel htmlFor="checkbox-state-disabled-checked">Disabled Checked</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-disabled-unchecked" disabled />
        <FieldLabel htmlFor="checkbox-state-disabled-unchecked">Disabled Unchecked</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-read-only" defaultChecked readOnly />
        <FieldLabel htmlFor="checkbox-state-read-only">Read Only</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-invalid" defaultChecked aria-invalid />
        <FieldLabel htmlFor="checkbox-state-invalid">Invalid Checked</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="checkbox-state-invalid-unchecked" aria-invalid />
        <FieldLabel htmlFor="checkbox-state-invalid-unchecked">Invalid Unchecked</FieldLabel>
      </Field>
    </div>
  );
}
