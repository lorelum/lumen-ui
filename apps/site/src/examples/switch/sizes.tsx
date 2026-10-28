import { Switch } from "@lorelum/lumen-ui/components/switch";
import { Field } from "@lorelum/lumen-ui/components/field";

export default function SwitchSizes() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {(["sm", "default", "lg"] as const).map((size, index) => (
        <Field key={size} orientation="horizontal" className="w-fit">
          <Switch id={`switch-size-${size}`} size={size} defaultChecked />
          <Field.Label htmlFor={`switch-size-${size}`}>
            {["Small", "Default", "Large"][index]}
          </Field.Label>
        </Field>
      ))}
    </div>
  );
}
