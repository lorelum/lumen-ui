import { Switch } from "@lorelum/lumen-ui/components/switch";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function SwitchStates() {
  return (
    <div className="flex flex-wrap gap-6">
      <Field disabled orientation="horizontal" className="w-fit">
        <Switch id="switch-disabled" defaultChecked />
        <Field.Label htmlFor="switch-disabled">Disabled</Field.Label>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <Switch id="switch-readonly" readOnly defaultChecked />
        <Field.Label htmlFor="switch-readonly">Read Only</Field.Label>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <Switch id="switch-invalid" aria-invalid />
        <Field.Label htmlFor="switch-invalid">Invalid</Field.Label>
      </Field>
    </div>
  );
}
