import { Switch } from "@lorelum/lumen-ui/components/switch";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function SwitchBasic() {
  return (
    <Field orientation="horizontal" className="w-fit">
      <Switch id="switch-basic" defaultChecked />
      <Field.Label htmlFor="switch-basic">接收任务通知</Field.Label>
    </Field>
  );
}
