import { Switch } from "@lorelum/lumen-ui/components/switch";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function SwitchColors() {
  return (
    <div className="flex flex-wrap gap-6">
      {(["primary", "success", "danger", "var(--chart-4)"] as const).map((color, index) => (
        <Field key={color} orientation="horizontal" className="w-fit">
          <Switch id={`switch-color-${index}`} color={color} defaultChecked />
          <Field.Label htmlFor={`switch-color-${index}`}>
            {["Primary", "Success", "Danger", "Custom"][index]}
          </Field.Label>
        </Field>
      ))}
    </div>
  );
}
