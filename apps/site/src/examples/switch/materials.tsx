import { Switch } from "@lorelum/lumen-ui/components/switch";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function SwitchMaterials() {
  return (
    <div className="flex flex-wrap gap-6">
      <Field orientation="horizontal" className="w-fit">
        <Switch id="switch-clear" material="clear" defaultChecked />
        <Field.Label htmlFor="switch-clear">Clear Track</Field.Label>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <Switch id="switch-glass-thumb" defaultChecked>
          <Switch.Thumb material="balanced" />
        </Switch>
        <Field.Label htmlFor="switch-glass-thumb">Glass Thumb</Field.Label>
      </Field>
    </div>
  );
}
