import { Switch } from "@lorelum/lumen-ui/components/switch";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function SwitchMotion() {
  return (
    <div className="flex flex-wrap gap-6">
      <Field orientation="horizontal" className="w-fit">
        <Switch id="switch-motion-clear" />
        <Field.Label htmlFor="switch-motion-clear">Clear Motion</Field.Label>
      </Field>
      <Field orientation="horizontal" className="w-fit">
        <Switch id="switch-motion-balanced">
          <Switch.Thumb motionMaterial="balanced" motionColor="primary" />
        </Switch>
        <Field.Label htmlFor="switch-motion-balanced">Balanced Motion</Field.Label>
      </Field>
    </div>
  );
}
